import { jobs } from './../../queues/jobs.name';
import { BadgeGenerateQueue } from './../../queues/badge.queue';
import { Request } from "express";
import { Approval_Status, Prisma, Product, Role } from "../../../generated/prisma/client";
import AppError from "../../error/AppError";
import { paginationHelper, TPaginationOptions } from "../../helper/pagination.helper";
import { redisPub } from "../../redis";
import prisma from "../../shared/prisma";
import { categoryService } from "../category/category.service";
import httpStatus from "http-status";
import { BuildFingerPrint } from "../../utils/BuildfingerPrint";
import { chatService } from "../chat/chat.service";
import { SendMessageHandle, UpdateMessageHandle } from "../../socket/handlers/MessageHandler";
import moment from "moment";
import { notificationQueue, priceDropNotificationQueue } from "../../queues/notificaion.queue";
import { redisKeys } from '../../redis/keys';
import { offerService } from '../offer/offer.service';
import { userService } from '../user/user.service';
import { sellCountriesService } from '../sellCountries/sellCountries.service';
import { ProductSizeInput, sizeService } from '../size/size.service';
import { brandService, ProductBrandInput } from '../brand/brand.service';

type ProductOtherPayload = {
    images: { key: string, url: string }[],
    charities: string[],
    donationPrivacy: boolean,
    meterials : string[],
    size?: ProductSizeInput,
    brand?: ProductBrandInput
}

const addNewProduct = async (payload: Product & ProductOtherPayload, role: string, userId: string) => {

    const { images, charities, donationPrivacy, createdAt, updatedAt, catagory_hierarchy, finalPrice, discountPct, price, meterials, size, brand, ...morePayload } = payload;

    //charity required for all roles, without eco friendly store and charity shop and charitable organization

    const non_req_charity_roles: string[] = [Role.ECO_FRIENDLY_STORE, Role.CHARITY_SHOP];
    const isAllowCharity = !non_req_charity_roles.includes(role);

    if (isAllowCharity && (!charities || charities?.length === 0 || morePayload?.donation_percent < 5)) {

        throw new AppError(httpStatus.BAD_REQUEST, "Minimum donation percentage and charity is required");
    }

    const category = await categoryService.haveChildCategory(payload?.categoryId);
    //checking catalog is avaialable or not
    if (!category) {
        throw new AppError(httpStatus.NOT_FOUND, "Selected catalog doesn't exist")
    }
    //checking have child category
    if (category?.children && category?.children?.length > 0) {
        throw new AppError(httpStatus.CONFLICT, "Please, select next catalog")
    }

    // the website and assisted sell both send size: { id, name, format }: a listed size or a custom one
    if (!size) {
        throw new AppError(httpStatus.BAD_REQUEST, "Size is required")
    }
    const resolved = await sizeService.resolveProductSize({ categoryId: payload.categoryId, size });
    const customSize = resolved.customSize;
    // for a custom size the id is set when it is created, inside the transaction below
    if (resolved.sizeId) morePayload.sizeId = resolved.sizeId;
    morePayload.SizeFormat = resolved.SizeFormat;

    // brand: { id, name }: a listed brand, an existing brand with the same name, or a new custom brand
    if (!brand) {
        throw new AppError(httpStatus.BAD_REQUEST, "Brand is required")
    }
    const resolvedBrand = await brandService.resolveProductBrand(brand);
    const customBrand = resolvedBrand.customBrand;
    // for a new custom brand the id is set when it is created, inside the transaction below
    if (resolvedBrand.brandId) morePayload.brandId = resolvedBrand.brandId;

    //get category hierarchy list
    const categories = await categoryService.getParentChain({ categoryId: payload?.categoryId });
    const hierarchy = categories.map(cat => cat?.id);

    // check payload charities exact charity or not
    if (charities?.length > 0) {
        const CHARITY_ROLES = [
            Role.CHARITY_SHOP,
            Role.CHARITABLE_ORGANIZATION,
        ];
        const charityIds = charities;
        const validCharities = await prisma.auth.findMany({
            where: {
                userId: { in: charityIds },
                role: { in: CHARITY_ROLES },
                isDeleted: false,
                status: true,
                approval_status: Approval_Status.Approved
            },
            select: { userId: true, role: true },
        });

        const validIds = new Set(validCharities.map((a) => a.userId));
        const invalidIds = charityIds.filter((id) => !validIds.has(id));

        if (invalidIds.length > 0) {
            throw new Error(
                `The following IDs are not a Charity Shop or Charitable Organization: ${invalidIds.join(", ")}`
            );
        }
    }

    const finalcharities = isAllowCharity ? charities?.map(i => ({ charityId: i, isAnonymous: donationPrivacy ? true : false })) : [];

    //calculate price
    const lastPrice = price - (price * (discountPct / 100));

    // const checking shipment from is exist or not the seller
    const address = await userService.addressesByUser(userId);

    if (!address?.sellingAddress) {
        throw new AppError(httpStatus.BAD_REQUEST, "Please, add your shipment address first")
    }

    //check the shipment country is available or not for selling
    const country = await sellCountriesService.getCountryByCode(address?.sellingAddress?.countryCode);

    if (!country) {
        throw new AppError(httpStatus.BAD_REQUEST, "Selling is not available in your country, will be available soon.");
    }

    // a custom size / brand is created only now, with the product, so a failed create leaves no stray row
    const res = await prisma.$transaction(async (tx) => {
        const sizeId = customSize ? (await tx.size.create({ data: customSize })).id : morePayload.sizeId;
        const brandId = customBrand
            ? (await tx.brand.create({ data: { name: customBrand.name, isCustom: true } })).id
            : morePayload.brandId;

        return tx.product.create({
            data: {
                images: { create: images },
                charities: { create: finalcharities },
                ...morePayload,
                sizeId,
                brandId,
                donationAnonymous: donationPrivacy,
                price,
                discountPct,
                finalPrice: lastPrice,
                stock: 1,
                catagory_hierarchy: hierarchy,
                userId,
                materials: {
                    createMany: {
                        data: meterials?.map(m => ({ materialId: m }))
                    }
                }
            }
        });
    });

    //check badge
    BadgeGenerateQueue.add(jobs.badgeGenerate, { type: "STYLE_STARTER", userId });

    //dlt cache
    await redisKeys.incrementUserVersion({ userId });

    return res;
}

const allProducts = async (query: Record<string, unknown>, options: TPaginationOptions, userId?: string) => {

    const AndConditions: Prisma.ProductWhereInput[] = [{ isDeleted: false }];

    const { limit, skip, sortBy, sortOrder, page } = paginationHelper.calculatePagination(options);

    const { searchTerm, category, minPrice, maxPrice, conditions, brands, sizes, colors, materials, stock, authenticate, ...moreFields } = query;

    const cacheQuery: { [key: string]: unknown } = { limit, skip, sortBy, sortOrder, page };

    if (searchTerm) {
        const tokens = (searchTerm as string).trim().toLowerCase().split(/\s+/).filter(Boolean);
        cacheQuery.searchTerm = tokens.sort();

        tokens.forEach((token) => {
            AndConditions.push({
                OR: [
                    { brand: { name: { contains: token, mode: "insensitive" } } },
                    { size: { title: { contains: token, mode: "insensitive" } } },
                    { title: { contains: token, mode: "insensitive" } },
                    { description: { contains: token, mode: "insensitive" } },
                    { tags: { hasSome: [token] } },
                    { catagory_hierarchy: { hasSome: [token] } }, // এটা যোগ করুন
                ],
            });
        });
    }

    if (category) {
        AndConditions.push({
            catagory_hierarchy: {
                has: category as string
            }
        });
        cacheQuery.category = category;
    }

    if (brands) {
        const splitBrand = (brands as string).split(",").map((s) => s.trim()).filter(Boolean).sort();
        cacheQuery.brands = splitBrand;
        AndConditions.push({
            brandId: {
                in: splitBrand
            }
        });
    }
    if (sizes) {
        const splitSize = (sizes as string).split(",").map((s) => s.trim()).filter(Boolean).sort();
        cacheQuery.sizes = splitSize;
        AndConditions.push({
            sizeId: {
                in: splitSize
            }
        });
    }

    if (conditions) {
        const splitCondition = (conditions as string).toLowerCase().split(",").map((s) => s.trim()).filter(Boolean).sort();
        cacheQuery.conditions = splitCondition;
        AndConditions.push({
            condition: {
                in: splitCondition
            },
        });
    }
    if (colors) {
        const splitColors = (colors as string).toLowerCase().split(",").map((s) => s.trim()).filter(Boolean).sort();
        cacheQuery.colors = splitColors;
        AndConditions.push({
            color: {
                in: splitColors
            },
        });
    }
    const splitMaterials = materials ? (materials as string).split(",").map((s) => s.trim()).filter(Boolean).sort() : [];
    if (splitMaterials.length > 0) {
        cacheQuery.materials = splitMaterials;
        AndConditions.push({
            materials: {
                some: { materialId: { in: splitMaterials } }
            },
        });
    }

    if (stock && stock === "sold") {
        cacheQuery.stock = "sold";
        AndConditions.push({
            stock: {
                lte: 0
            }
        });
    } else if (stock && stock !== "all") {
        cacheQuery.stock = "available";
        AndConditions.push({
            stock: {
                gte: 1
            }
        });
    }

    if (minPrice || maxPrice) {
        AndConditions.push({
            finalPrice: {
                gte: minPrice ? Number(minPrice) : undefined,
                lte: maxPrice ? Number(maxPrice) : undefined,
            },
        });
        cacheQuery.minPrice = minPrice ? Number(minPrice) : undefined;
        cacheQuery.maxPrice = maxPrice ? Number(maxPrice) : undefined;
    }

    if (authenticate && authenticate === "true") {
        AndConditions.push({
            assistentSell: {}
        })
        cacheQuery.authenticate = "true";
    }

    if (Object.keys(moreFields)?.length > 0) {
        Object.entries(moreFields).forEach(([field, value]) => {
            if (value !== undefined && value !== null) {
                AndConditions.push({
                    [field]: {
                        equals: value,
                    },
                });
                cacheQuery[field] = value;
            }
        });
    }

    const whereConditions: Prisma.ProductWhereInput = AndConditions.length > 0 ? { AND: AndConditions } : {};

    // Generate a cache key based on the query
    const cacheKey = await redisKeys.productsKey({ query: cacheQuery, userId });
    const cachedData = await redisPub.get(cacheKey);

    if (cachedData) {
        return JSON.parse(cachedData);
    }

    // If no cached data, fetch from the database
    const response = await prisma.product.findMany({
        where: whereConditions,
        skip,
        take: limit,
        orderBy: {
            [sortBy]: sortOrder,
        },
        include: {
            images: {
                take: 1,
                orderBy: {
                    order: "asc"
                }
            },
            brand: true,
            size: true,
            _count: {
                select: {
                    favourites: true
                }
            },
            user: {
                select: {
                    userName: true,
                }
            },
            // is Favourites by user
            favourites: userId
                ? {
                    where: {
                        userId: userId,
                    },
                    select: {
                        id: true,
                    },
                }
                : false,
        },
    })

    const total = await prisma.product.count({
        where: whereConditions,
    });

    const result = {
        meta: paginationHelper.generatePaginationMeta({ total, page, limit }),
        data: response,
    };

    // Cache the result
    await redisPub.set(cacheKey, JSON.stringify(result), {
        EX: 60 * 10, // Cache for 10 minutes
    });

    return result;

}

const productsByUserId = async (query: Record<string, unknown>, options: TPaginationOptions, userId: string, currentUser?: string) => {

    const AndConditions: Prisma.ProductWhereInput[] = [{ isDeleted: false }, { userId }];

    const { limit, skip, sortBy, sortOrder, page } = paginationHelper.calculatePagination(options);

    const { searchTerm, category, minPrice, maxPrice, conditions, brands, sizes, colors, materials, showItemInCart, stock, authenticate, allowDonation, ...moreFields } = query;

    const cacheQuery: { [key: string]: unknown } = { limit, skip, sortBy, sortOrder, page };

    if (searchTerm) {

        const tokens = (searchTerm as string).trim().toLowerCase().split(/\s+/).filter(Boolean);
        cacheQuery.searchTerm = tokens.sort();

        tokens.forEach((token) => {
            AndConditions.push({
                OR: [
                    { brand: { name: { contains: token, mode: "insensitive" } } },
                    { size: { title: { contains: token, mode: "insensitive" } } },
                    { title: { contains: token, mode: "insensitive" } },
                    { description: { contains: token, mode: "insensitive" } },
                    { tags: { hasSome: [token] } },
                ],
            });
        });
    }

    if (category) {
        AndConditions.push({
            catagory_hierarchy: {
                has: category as string
            }
        });
        cacheQuery.category = category;
    }

    if (brands) {
        const splitBrand = (brands as string).split(",").map((s) => s.trim()).filter(Boolean).sort();
        cacheQuery.brands = splitBrand;

        AndConditions.push({
            brandId: {
                in: splitBrand
            }
        });
        cacheQuery.brands = splitBrand;
    }
    if (sizes) {
        const splitSize = (sizes as string).split(",").map((s) => s.trim()).filter(Boolean).sort();
        AndConditions.push({
            sizeId: {
                in: splitSize,
            }
        });
        cacheQuery.sizes = splitSize;
    }

    if (conditions) {
        const splitCondition = (conditions as string).split(",").map((s) => s.trim()).filter(Boolean).sort();
        AndConditions.push({
            condition: {
                in: splitCondition
            },
        });
        cacheQuery.conditions = splitCondition;
    }
    if (colors) {
        const splitColors = (colors as string).split(",").map((s) => s.trim()).filter(Boolean).sort();
        AndConditions.push({
            color: {
                in: splitColors
            },
        });
        cacheQuery.colors = splitColors;
    }
    const splitMaterials = materials ? (materials as string).split(",").map((s) => s.trim()).filter(Boolean).sort() : [];
    if (splitMaterials.length > 0) {
        AndConditions.push({
            materials: {
                some: { materialId: { in: splitMaterials } }
            },
        });
        cacheQuery.materials = splitMaterials;
    }

    if (minPrice || maxPrice) {
        AndConditions.push({
            finalPrice: {
                gte: minPrice ? Number(minPrice) : undefined,
                lte: maxPrice ? Number(maxPrice) : undefined,
            },
        });
        cacheQuery.minPrice = minPrice ? Number(minPrice) : undefined;
        cacheQuery.maxPrice = maxPrice ? Number(maxPrice) : undefined;
    }

    if (stock && stock === "sold") {
        cacheQuery.stock = "sold";
        AndConditions.push({
            stock: {
                lte: 0
            }
        });
    } else if (stock && stock !== "on-sale") {
        cacheQuery.stock = "available";
        AndConditions.push({
            stock: {
                gte: 1
            }
        });
    }

    if (authenticate && authenticate === "true") {
        cacheQuery.authenticate = "true";
        AndConditions.push({
            assistentSell: {}
        })
    }

    if (allowDonation && allowDonation == "true") {
        cacheQuery.allowDonation = "true";
        AndConditions.push({
            donation_percent: {
                gt: 0
            }
        })
    }

    if (Object.keys(moreFields)?.length > 0) {
        Object.entries(moreFields).forEach(([field, value]) => {
            if (value !== undefined && value !== null) {
                AndConditions.push({
                    [field]: {
                        equals: value,
                    },
                });
                cacheQuery[field] = value;
            }
        });
    }

    const whereConditions: Prisma.ProductWhereInput = AndConditions.length > 0 ? { AND: AndConditions } : {};

    const cacheKey = await redisKeys.sellerProductsKey({ query: cacheQuery, sellerId: userId, cUserId: currentUser });
    const cachedData = await redisPub.get(cacheKey);
    if (cachedData) {
        return JSON.parse(cachedData);
    }

    const result = await prisma.product.findMany({
        where: whereConditions,
        skip,
        take: limit,
        orderBy: {
            [sortBy]: sortOrder,
        },
        include: {
            images: {
                take: 2,
                orderBy: {
                    order: "asc"
                },
                select: {
                    url: true,
                    id: true
                }
            },
            brand: true,
            size: true,
            category: true,
            user: {
                include: {
                    auth: {
                        select: {
                            role: true
                        }
                    },
                    picture: true
                },
            },
            //favourite count
            _count: {
                select: {
                    favourites: true,
                    cartItems: true,
                    offerItems: true
                }
            },
            // is Favourites by user
            favourites: currentUser
                ? {
                    where: {
                        userId: currentUser,
                    },
                    select: {
                        id: true,
                    },
                }
                : false,
            ...(showItemInCart ? {

                cartItems: currentUser ? {
                    where: {
                        group: {
                            userId: currentUser
                        }
                    }
                } : false

            } : {})
        },
    })

    const total = await prisma.product.count({
        where: whereConditions,
    });

    const res = {
        meta: paginationHelper.generatePaginationMeta({ total, page, limit }),
        data: result,
    };

    //set on redis cache
    await redisPub.setEx(cacheKey, 60 * 10, JSON.stringify(res)); //10 minutes cache

    return res;

}

const productsByUserName = async (query: Record<string, unknown>, options: TPaginationOptions, userName: string, currentUser?: string) => {

    const user = await prisma.user.findFirst({ where: { userName } });

    if (!user) {
        return { data: [] }
    }

    const result = await productsByUserId(query, options, user?.id, currentUser);

    return result;

}

const similarProductsFromSeller = async (productId: string, currentUser?: string) => {

    //check on cache
    const cacheKey = await redisKeys.smilarProductsOnSellerKey({ productId, userId: currentUser });
    const cachedData = await redisPub.get(cacheKey);
    if (cachedData) {
        return JSON.parse(cachedData);
    }

    const product = await prisma.product.findFirst({
        where: { id: productId },
        select: { userId: true, user: { select: { userName: true } }, categoryId: true, brandId: true }
    });

    if (!product) {
        return {
            isOwner: false,
            sellerUserName: null,
            products: []
        };
    }

    const similarProducts = await prisma.product.findMany({
        where: {
            userId: product.userId,
            id: { not: productId },
            isDeleted: false,
            stock: { gt: 0 }
        },
        take: 30,
        orderBy: {
            createdAt: "desc"
        },
        select: {
            id: true,
            title: true,
            finalPrice: true,
            price: true,
            images: {
                orderBy: {
                    order: "asc"
                },
                take: 1,
                select: {
                    url: true
                }
            },
            brand: {
                select: {
                    name: true
                }
            },
            // shown in the seller's format, with the UK value as an approximation
            SizeFormat: true,
            size: {
                select: {
                    title: true, UK: true, US: true, EU: true, FR: true, IT: true
                }
            },

            //favourite count
            _count: {
                select: {
                    favourites: true
                }
            },
            // is Favourites by user
            favourites: currentUser ? {
                where: {
                    userId: currentUser,
                },
                select: {
                    id: true,
                },
            } : false,

        }
    });

    const isOwner = currentUser === product.userId;

    const result = {
        isOwner,
        sellerUserName: product?.user?.userName,
        products: similarProducts
    }

    //set on redis cache
    await redisPub.setEx(cacheKey, 60 * 5, JSON.stringify(result)); //5 minutes cache

    return result
}

const sameCategoryProducts = async (productId: string, currentUser?: string) => {

    //check on cache
    const cacheKey = await redisKeys.similarCategoryProductsKey({ productId, userId: currentUser });

    const cachedData = await redisPub.get(cacheKey);
    if (cachedData) {
        return JSON.parse(cachedData);
    }

    const product = await prisma.product.findFirst({
        where: { id: productId },
        select: { categoryId: true, category: { select: { name: true } }, userId: true }
    });

    if (!product) {
        return {
            isOwner: false,
            categoryId: null,
            categoryName: null,
            products: []
        }
    }

    const similarProducts = await prisma.product.findMany({
        where: {
            id: { not: productId },
            categoryId: product?.categoryId,
            isDeleted: false,
            stock: { gt: 0 }
        },
        take: 30,
        orderBy: {
            createdAt: "desc"
        },
        select: {
            id: true,
            title: true,
            finalPrice: true,
            price: true,
            images: {
                orderBy: {
                    order: "asc"
                },
                take: 1,
            },
            brand: {
                select: {
                    name: true
                }
            },
            // shown in the seller's format, with the UK value as an approximation
            SizeFormat: true,
            size: {
                select: {
                    title: true, UK: true, US: true, EU: true, FR: true, IT: true
                }
            },

            //favourite count
            _count: {
                select: {
                    favourites: true
                }
            },
            // is Favourites by user
            favourites: currentUser ? {
                where: {
                    userId: currentUser,
                },
                select: {
                    id: true,
                },
            } : false,

        }
    });

    const isOwner = currentUser === product.userId;

    const result = {
        isOwner,
        categoryId: product?.categoryId,
        categoryName: product?.category?.name,
        products: similarProducts
    };

    //set on redis cache
    await redisPub.setEx(cacheKey, 60 * 5, JSON.stringify(result)); //5 minutes cache

    return result;
}

const sameColorProducts = async (productId: string, currentUser?: string) => {

    //check on cache
    const cacheKey = await redisKeys.similarColorProductsKey({ productId, userId: currentUser });
    const cachedData = await redisPub.get(cacheKey);
    if (cachedData) {
        return JSON.parse(cachedData);
    }

    const product = await prisma.product.findFirst({
        where: { id: productId },
        select: { color: true, userId: true }
    });

    if (!product) {
        return {
            isOwner: false,
            color: null,
            products: []
        };
    }

    const similarProducts = await prisma.product.findMany({
        where: {
            id: { not: productId },
            color: product?.color,
            isDeleted: false,
            stock: { gt: 0 }
        },
        take: 30,
        orderBy: {
            createdAt: "desc"
        },
        select: {
            id: true,
            title: true,
            finalPrice: true,
            price: true,
            images: {
                orderBy: {
                    order: "asc"
                },
                take: 1,
            },
            brand: {
                select: {
                    name: true
                }
            },
            // shown in the seller's format, with the UK value as an approximation
            SizeFormat: true,
            size: {
                select: {
                    title: true, UK: true, US: true, EU: true, FR: true, IT: true
                }
            },

            //favourite count
            _count: {
                select: {
                    favourites: true
                }
            },
            // is Favourites by user
            favourites: currentUser ? {
                where: {
                    userId: currentUser,
                },
                select: {
                    id: true,
                },
            } : false,

        }
    });

    const isOwner = currentUser === product.userId;

    const result = {
        isOwner,
        color: product?.color,
        products: similarProducts
    };

    //set on redis cache
    await redisPub.setEx(cacheKey, 60 * 5, JSON.stringify(result)); //5 minutes cache

    return result;
}

const newArrivalProducts = async () => {
    const AndConditions: Prisma.ProductWhereInput[] = [{ isDeleted: false }, { stock: { gt: 0 } }];

    const whereConditions: Prisma.ProductWhereInput = AndConditions.length > 0 ? { AND: AndConditions } : {};

    const result = await prisma.product.findMany({
        where: whereConditions,
        take: 10,
        orderBy: {
            createdAt: "desc",
        },
        include: {
            images: {
                orderBy: {
                    order: "asc"
                },
                take: 1,
            },
            // product cards show the size in the seller's format
            size: true,
        },
    })

    return result;

}

async function getViewKey(req: Request, productId?: string) {

    // Guest — build fingerprint
    const fingerprint = BuildFingerPrint(req);

    return {
        productKey: `view:guest:${fingerprint}:${productId}`,
        userkey: `view:guest:${fingerprint}`
    };
}

const productDetails = async (productId: string, req: Request, userId?: string) => {

    //check cache first
    const cacheKey = await redisKeys.productDetailKey({ productId, userId });
    const cachedData = await redisPub.get(cacheKey);
    if (cachedData) {
        return JSON.parse(cachedData);
    }

    const details = await prisma.product.findFirst({
        where: {
            id: productId
        },
        include: {
            category: true,
            brand: true,
            size: true,
            images: true,
            materials: {
                include: {
                    material: true
                }
            },
            charities: {
                include: {
                    charity: {
                        select: {
                            id: true,
                            fname: true,
                            lname: true,
                            userName: true,
                            bio: true,
                            charityThumbnail: {
                                select: {
                                    url: true
                                }
                            },
                            auth: {
                                select: {
                                    role: true
                                }
                            }
                        }
                    }
                }
            },
            user: {
                select: {
                    id: true,
                    auth: {
                        select: {
                            role: true
                        }
                    },
                    picture: {
                        select: {
                            url: true
                        }
                    },
                    _count: {
                        select: {
                            products: {
                                where: {
                                    stock: { gt: 0 },
                                    isDeleted: false
                                }
                            }
                        }
                    },
                    userName: true,
                    avgRating: true,
                    email: true,
                    phone: true,
                    ratingsReceived: {

                    }
                },

            },
            _count: {
                select: {
                    cartItems: {
                        where: {
                            group: {
                                userId: userId
                            }
                        }
                    },
                }
            },
            // Add this 👇
            favourites: userId
                ? {
                    where: {
                        userId: userId,
                    },
                    select: {
                        id: true,
                    },
                }
                : false,

            cartItems: userId ? {
                where: {
                    group: {
                        userId: userId
                    }
                },
                select: {
                    id: true,
                },
            } : false
        }
    });

    if (!details) {
        return null
    }

    const { productKey: viewKey, userkey } = await getViewKey(req, productId);

    // SET only if NOT exists, auto-expire after 1 hour
    const isNew = await redisPub.set(viewKey, 1, {
        EX: 3600,  // expire after 1 hour
        NX: true   // only set if NOT exists
    });

    if (isNew) {
        // Insert in DB as product views
        await prisma.productView.create({
            data: {
                productKey: viewKey,
                userkey,
                productId,
                userId
            }
        });

        //delete recent view cache for this user
        const recentViewCacheKey = await redisKeys.recentViewedProductsKey({ viewKey: userkey, userId });
        await redisPub.del(recentViewCacheKey);
    }

    // size chart = the full group the product size belongs to (size group or letter group)
    const sizeWithGroup = details?.sizeId
        ? await prisma.size.findUnique({
            where: { id: details.sizeId },
            include: {
                sizeGroup: { include: { sizes: { orderBy: { order: "asc" } } } },
                letterSizeGroup: { include: { sizes: { orderBy: { order: "asc" } } } },
            }
        })
        : null;

    const chartGroup = sizeWithGroup?.sizeGroup ?? sizeWithGroup?.letterSizeGroup ?? null;
    const sizechart = chartGroup
        ? { groupName: chartGroup.groupName, isLetter: Boolean(sizeWithGroup?.letterSizeGroup), sizes: chartGroup.sizes }
        : null;

    const result = {
        ...details,
        sizechart,
        isMyProduct: userId === details?.userId
    }

    if (details) {
        //set on redis cache
        await redisPub.setEx(cacheKey, 60 * 5, JSON.stringify(result)); //5 minutes cache
    }

    return result;
}

const productStats = async (productId: string, currentUserId?: string) => {
    //check cache first
    const cacheKey = await redisKeys.productStatsKey({ productId, userId: currentUserId });
    const cachedData = await redisPub.get(cacheKey);
    if (cachedData) {
        return JSON.parse(cachedData);
    }

    const stats = await prisma.product.findFirst({
        where: { id: productId, },
        select: {
            _count: {
                select: {
                    favourites: true,
                    cartItems: currentUserId ? {
                        where: {
                            group: {
                                NOT: {
                                    userId: currentUserId
                                }
                            }
                        }
                    } : true,
                    offerItems: currentUserId ? {
                        where: {
                            offer: {
                                NOT: {
                                    buyerId: currentUserId
                                }
                            }
                        }
                    } : true,
                }
            }
        }
    });

    if (stats) {
        //set on redis cache
        await redisPub.setEx(cacheKey, 60 * 5, JSON.stringify(stats)); //5 minutes cache
    }

    return stats;
}

const recentViewProducts = async (viewKey: string, currentUserId?: string) => {
    //check cache first
    const cacheKey = await redisKeys.recentViewedProductsKey({ viewKey, userId: currentUserId });
    const cachedData = await redisPub.get(cacheKey);
    if (cachedData) {
        return JSON.parse(cachedData);
    }

    const products = await prisma.productView.findMany({
        where: {
            userkey: viewKey,
        },
        distinct: "productId",
        take: 20,
        orderBy: {
            createdAt: 'desc',
        },
        include: {
            product: {
                include: {
                    images: {
                        orderBy: {
                            order: "asc"
                        },
                        take: 1,
                    },
                    _count: {
                        select: {
                            favourites: true
                        }
                    },
                    brand: true,
                    size: true,
                    favourites: currentUserId
                        ? {
                            where: {
                                userId: currentUserId,
                            },
                            select: {
                                id: true,
                            },
                        }
                        : false,
                },
            }
        }
    })

    //set on redis cache
    await redisPub.setEx(cacheKey, 60 * 10, JSON.stringify(products)); //10 minutes cache

    return products;
}

const trendingProducts = async (userId?: string) => {
    const cacheKey = await redisKeys.trendingProductsKey({ userId });
    const cachedData = await redisPub.get(cacheKey);
    if (cachedData) {
        return JSON.parse(cachedData);
    }

    const since = moment().subtract(7, 'days').toDate(); // last 7 days

    const [views, orders, wishlists, offers] = await Promise.all([
        // views in last 7 days
        prisma.productView.groupBy({
            by: ['productId'],
            where: { createdAt: { gte: since }, product: { isDeleted: false, stock: { gt: 0 } } },
            _count: { productId: true },
        }),
        // orders in last 7 days
        prisma.orderItem.groupBy({
            by: ['productId'],
            where: {
                createdAt: { gte: since }, product: { isDeleted: false, stock: { gt: 0 } }
            },
            _count: { productId: true }
        }),
        // wishlists in last 7 days
        prisma.favourite.groupBy({
            by: ['productId'],
            where: { createdAt: { gte: since }, product: { isDeleted: false, stock: { gt: 0 } } },
            _count: { productId: true }
        }),
        // offers in last 7 days
        prisma.offerItem.groupBy({
            by: ['productId'],
            where: { createdAt: { gte: since }, product: { isDeleted: false, stock: { gt: 0 } } },
            _count: { productId: true }
        })
    ])

    // build score map
    const scoreMap: Record<string, number> = {}

    const WEIGHTS = {
        view: 1.5,
        order: 3,   // orders matter most
        wishlist: 2,
        offer: 2.5
    }

    views.forEach(v => {
        scoreMap[v.productId] = (scoreMap[v.productId] ?? 0) + v._count.productId * WEIGHTS.view
    })
    orders.forEach(o => {
        scoreMap[o.productId] = (scoreMap[o.productId] ?? 0) + o._count.productId * WEIGHTS.order
    })
    wishlists.forEach(w => {
        scoreMap[w.productId] = (scoreMap[w.productId] ?? 0) + w._count.productId * WEIGHTS.wishlist
    })
    offers.forEach(o => {
        scoreMap[o.productId] = (scoreMap[o.productId] ?? 0) + o._count.productId * WEIGHTS.offer
    })

    // sort by score and get top 12
    const trendingIds = Object.entries(scoreMap)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 12)
        .map(([productId]) => productId)

    // fetch full product data
    const trendingProducts = await prisma.product.findMany({
        where: { id: { in: trendingIds } },
        take: 12,
        include: {
            images: {
                orderBy: {
                    order: "asc"
                },
                take: 1,
            },
            brand: true,
            size: true,
            category: true,
            user: {
                include: {
                    auth: {
                        select: {
                            role: true
                        }
                    },
                    picture: true
                },
            },
            _count: {
                select: {
                    favourites: true
                }
            },
            // Add this 👇
            favourites: userId
                ? {
                    where: {
                        userId: userId,
                    },
                    select: {
                        id: true,
                    },
                }
                : false,
        }
    })

    // preserve score order
    const sorted = trendingIds
        .map(id => trendingProducts.find(p => p.id === id))
        .filter((p): p is (typeof trendingProducts)[number] => p !== undefined)

    //set on redis cache
    await redisPub.setEx(cacheKey, 60 * 10, JSON.stringify(sorted)); //10 minutes cache

    return sorted;
}

const topSellingProducts = async (userId?: string) => {

    const products = await prisma.product.findMany({
        where: {
            orderItems: {
                some: {
                    order: {
                        status: "COMPLETED"
                    }
                }
            },
            isDeleted: false
        },
        orderBy: {
            orderItems: { _count: 'desc' }  // sort by number of order items
        },
        take: 12,
        include: {
            images: {
                orderBy: {
                    order: "asc"
                },
                take: 1,
            },
            brand: true,
            size: true,
            category: true,
            user: {
                include: {
                    auth: {
                        select: {
                            role: true
                        }
                    },
                    picture: true
                },
            },
            _count: {
                select: {
                    favourites: true
                }
            },
            // Add this 👇
            favourites: userId
                ? {
                    where: {
                        userId: userId,
                    },
                    select: {
                        id: true,
                    },
                }
                : false,
        }
    })

    return products;
}

const recomendedProducts = async (viewKey: string, userId?: string) => {

    // 1. Get recent viewed product IDs (last 10)
    const recentViews = await prisma.productView.findMany({
        where: {
            userkey: viewKey,
        },
        distinct: "productId",
        take: 10,
        orderBy: {
            createdAt: 'desc',
        },
        select: { productId: true },
    });

    // 2. Get wishlist product IDs (authenticated only)
    const wishlistItems = userId
        ? await prisma.favourite.findMany({
            where: { userId },
            select: { productId: true },
        })
        : [];

    const viewedIds = recentViews.map((v) => v.productId);
    const wishlistIds = wishlistItems.map((w) => w.productId);

    // combine all interacted product IDs
    const interactedIds = [...new Set([...viewedIds, ...wishlistIds])];

    if (interactedIds.length === 0) {
        // Cold start — return popular/featured products
        return trendingProducts(userId)
    }

    // 3. Get categories & tags from interacted products
    const interactedProducts = await prisma.product.findMany({
        where: { id: { in: interactedIds } },
        select: { categoryId: true, tags: true, brandId: true },
    });

    const categoryIds = [...new Set(interactedProducts.map((p) => p.categoryId))];
    const brandIds = [...new Set(interactedProducts.map((p) => p.brandId))];
    const tags = [...new Set(interactedProducts.flatMap((p) => p.tags))];

    // 4. Find similar products — exclude already interacted ones
    const recommended = await prisma.product.findMany({
        where: {
            id: { notIn: interactedIds },   // exclude seen/wishlisted
            OR: [
                { categoryId: { in: categoryIds } },  // same category
                { tags: { hasSome: tags } },    // matching tags
                { brandId: { in: brandIds } },    // matching brands
            ],
        },
        orderBy: [
            { favourites: { _count: 'desc' } },       // most wishlisted first
            { viewers: { _count: 'desc' } },       // most viewed second
        ],
        take: 8,
        include: {
            images: {
                orderBy: {
                    order: "asc"
                },
                take: 1,
            },
            brand: true,
            size: true,
            category: true,
            user: {
                include: {
                    auth: {
                        select: {
                            role: true
                        }
                    },
                    picture: true
                },
            },
            _count: {
                select: {
                    favourites: true
                }
            },
            // Add this 👇
            favourites: userId
                ? {
                    where: {
                        userId: userId,
                    },
                    select: {
                        id: true,
                    },
                } : false
        }
    });

    return recommended;

}

const authenticateProducts = async (options: TPaginationOptions, userId?: string) => {

    const { limit, skip, sortBy, sortOrder, page } = paginationHelper.calculatePagination(options);

    const cacheQuery: { [key: string]: unknown } = { limit, skip, sortBy, sortOrder, page };

    //check cache first
    const cacheKey = await redisKeys.authenticProductsKey({ query: cacheQuery, userId });
    const cachedData = await redisPub.get(cacheKey);

    if (cachedData) {
        return JSON.parse(cachedData);
    }

    const result = await prisma.product.findMany({
        where: {
            assistentSell: {},
            isDeleted: false,
            stock: { gt: 0 }
        },
        skip,
        take: limit,
        orderBy: {
            [sortBy]: sortOrder,
        },
        include: {
            images: {
                take: 1,
                orderBy: {
                    order: "asc"
                }
            },
            brand: true,
            size: true,
            category: true,
            user: {
                include: {
                    auth: {
                        select: {
                            role: true
                        }
                    },
                    picture: true
                },
            },
            //favourite count
            _count: {
                select: {
                    favourites: true
                }
            },
            // is Favourites by user
            favourites: userId
                ? {
                    where: {
                        userId: userId,
                    },
                    select: {
                        id: true,
                    },
                }
                : false,
        },
    })

    const total = await prisma.product.count({
        where: {
            isDeleted: false,
            stock: { gt: 0 },
            assistentSell: {}
        },
    });

    const res = {
        meta: paginationHelper.generatePaginationMeta({ total, page, limit }),
        data: result,
    };

    //set on redis cache
    await redisPub.setEx(cacheKey, 60 * 10, JSON.stringify(res)); //10 minutes cache

    return res;
}

const donationSupportByProduct = async (productId: string) => {

    //check cache first
    const cacheKey = await redisKeys.productCharitiesKey({ productId });
    const cachedData = await redisPub.get(cacheKey);
    if (cachedData) {
        return JSON.parse(cachedData);
    }

    const donations = await prisma.product.findFirst({
        where: {
            id: productId
        },
        select: {
            charities: {
                select: {
                    charity: {
                        select: {
                            fname: true,
                            lname: true,
                            userName: true,
                            charityThumbnail: {
                                select: {
                                    url: true
                                }
                            },
                            bio: true,
                            description: true,
                        }
                    }
                }
            },
            donation_percent: true,
            finalPrice: true,
        }
    })

    const result = {
        charities: donations?.charities || [],
        donation_percent: donations?.donation_percent || 0,
        donation_amount: donations?.finalPrice ? (donations.finalPrice * (donations.donation_percent / 100)) : 0
    };

    if (donations) {
        //set on redis cache
        await redisPub.setEx(cacheKey, 60 * 10, JSON.stringify(result)); //10 minutes cache
    }

    return result;

}

const dropPriceForAProduct = async (payload: { productId: string, newPrice: number }, currentUser: { id: string, userName: string, role: string }) => {

    const { productId, newPrice } = payload;

    const { id: currentUserId, userName: currentUserName } = currentUser;

    const product = await prisma.product.findFirst({
        where: {
            id: productId,
            isDeleted: false
        }
    });

    if (!product) {
        throw new AppError(httpStatus.NOT_FOUND, "Product does not exist");
    }

    if (product.userId !== currentUserId && currentUser.role !== Role.ADMIN) {
        throw new AppError(httpStatus.FORBIDDEN, "You are not authorized to drop the price of this product");
    }

    if (product?.stock <= 0) {
        throw new AppError(httpStatus.BAD_REQUEST, "Product is out of stock");
    }

    if (newPrice >= product.finalPrice) {
        throw new AppError(httpStatus.BAD_REQUEST, "New price must be less than the current price");
    }

    const percentageDrop = Number(
        (((product.price - newPrice) / product.price) * 100).toFixed(2)
    );

    const updatedProduct = await prisma.product.update({
        where: {
            id: productId
        },
        data: {
            finalPrice: newPrice,
            discountPct: percentageDrop,
        }
    });

    //send notification
    priceDropNotificationQueue.add(jobs.priceDropNotification, {
        productId: updatedProduct.id,
        sellerId: updatedProduct.userId,
    });

    //increment redis product version for cache invalidation
    await redisKeys.incrementProductsVersion();

    return null;

}

const makeAnOfferAsBuyer = async (
    payload: {
        productIds: string[];
        offerPrice: number;
        sellerId: string;
    },
    currentUser: {
        id: string;
        userName: string;
    }
) => {
    const { id: currentUserId, userName: currentUserName } = currentUser;

    const {
        productIds,
        offerPrice,
        sellerId: user2Id
    } = payload;

    // Basic validation
    if (!productIds?.length || !user2Id || offerPrice <= 0) {
        throw new AppError(
            httpStatus.BAD_REQUEST,
            "Invalid offer information"
        );
    }

    if (currentUserId === user2Id) {
        throw new AppError(
            httpStatus.BAD_REQUEST,
            "You cannot send an offer to yourself"
        );
    }

    if (new Set(productIds).size !== productIds.length) {
        throw new AppError(
            httpStatus.BAD_REQUEST,
            "Duplicate products are not allowed"
        );
    }

    // Fetch products without restricting ownership
    const products = await prisma.product.findMany({
        where: {
            id: { in: productIds },
            isDeleted: false,
            stock: { gt: 0 }
        },
        select: {
            id: true,
            finalPrice: true,
            userId: true,
            images: {
                orderBy: {
                    order: "asc"
                },
                take: 1,
                select: {
                    url: true
                }
            }
        }
    });

    if (products.length !== productIds.length) {
        throw new AppError(
            httpStatus.NOT_FOUND,
            "Some items don't exist or are unavailable"
        );
    }

    // Ensure all products belong to the same seller
    const productOwnerIds = [
        ...new Set(products.map(product => product.userId))
    ];

    if (productOwnerIds.length !== 1) {
        throw new AppError(
            httpStatus.BAD_REQUEST,
            "All products must belong to the same seller"
        );
    }

    const productOwnerId = productOwnerIds[0];

    // Automatically identify buyer and seller
    const sendByBuyer = productOwnerId !== currentUserId;

    const buyerId = sendByBuyer
        ? currentUserId
        : user2Id;

    const actualSellerId = sendByBuyer
        ? productOwnerId
        : currentUserId;

    // Validate receiver
    if (sendByBuyer && productOwnerId !== user2Id) {
        throw new AppError(
            httpStatus.BAD_REQUEST,
            "Invalid seller"
        );
    }

    if (!sendByBuyer && user2Id !== buyerId) {
        throw new AppError(
            httpStatus.BAD_REQUEST,
            "Invalid buyer"
        );
    }

    // Get receiver information
    const receiver = await prisma.user.findFirst({
        where: {
            id: user2Id,
            auth: {
                isverified: true,
                status: true
            }
        },
        select: {
            userName: true,
            fcmToken: true,
            id: true
        }
    });

    if (!receiver) {
        throw new AppError(
            httpStatus.NOT_FOUND,
            "Receiver does not exist"
        );
    }

    // Create or retrieve chat
    const chat = await chatService.createChat({
        currentUserId,
        user2Id,
        products: productIds
    });

    // Create offer and message
    const result = await prisma.$transaction(async (tx) => {

        const offer = await tx.offer.create({
            data: {
                buyerId,
                sellerId: actualSellerId,
                offeredPrice: offerPrice,

                actualPrice: products.reduce(
                    (sum, product) => sum + product.finalPrice,
                    0
                ),

                offerItems: {
                    create: products.map(product => ({
                        productId: product.id,
                        quantity: 1
                    }))
                },

                expiredAt: sendByBuyer ? null : moment().add(24, 'hours').toDate(),

                sendByBuyer,
                // Buyer sends → PENDING
                // Seller sends → ACCEPTED
                status: sendByBuyer ? "PENDING" : "ACCEPTED"

            }
        });

        const msg = await tx.message.create({
            data: {
                receiverId: user2Id,
                senderId: currentUserId,
                offerId: offer.id,
                chatId: chat.id,
                type: "OFFER",
            },
            include: {
                files: true,
                sender: {
                    select: {
                        id: true,
                        picture: {
                            select: {
                                url: true
                            }
                        },
                        userName: true
                    }
                },
                receiver: {
                    select: {
                        id: true,
                        picture: {
                            select: {
                                url: true
                            }
                        },
                        userName: true
                    }
                },
                offer: {
                    include: {
                        offerItems: {
                            select: {
                                id: true,
                                product: {
                                    select: {
                                        finalPrice: true,
                                        stock: true,
                                        id: true,
                                        title: true,
                                        donation_percent: true,
                                        images: {
                                            take: 1,
                                            orderBy: {
                                                order: "asc"
                                            },
                                            select: {
                                                id: true,
                                                url: true
                                            }
                                        }
                                    }
                                }
                            }
                        },
                        seller: {
                            select: {
                                userName: true,
                                picture: {
                                    select: {
                                        url: true
                                    }
                                }
                            }
                        }
                    }
                }
            }
        });

        return { msg, offer };
    });

    // Send realtime message
    SendMessageHandle(
        (global as any).socketio,
        { ...result.msg, user1Id: chat?.user1Id, user2Id: chat?.user2Id },
        () => { }
    );

    // Notification
    const isBundle = products.length > 1;

    const notificationTitle = sendByBuyer
        ? `**${currentUserName}** sent you ${isBundle ? "a bundle" : "an"} offer`
        : `**${currentUserName}** sent you ${isBundle ? "a bundle" : "an"} offer`;

    const notificationMessage = sendByBuyer
        ? `**${currentUserName}** sent you ${isBundle ? "a bundle" : "an"} offer to purchase your items.`
        : `**${currentUserName}** sent you ${isBundle ? "a bundle" : "an"} offer to purchase`;

    await notificationQueue.add(jobs.notification, {
        allowPushNotification: true,
        payload: {
            title: notificationTitle,
            message: notificationMessage,
            actorId: currentUserId,
            receiverId: receiver.id,
            entityId: chat?.id,
            entityType: "OFFER",
            entityImgs: products.map(product => product.images[0]?.url),
            type: sendByBuyer ? "OFFER_RECEIVED" : "OFFER_ACCEPTED",
            fcmToken: receiver.fcmToken,
            groupKeyId: result.offer.id
        }
    });

    return chat;
};

const acceptOfferAsSeller = async (offerId: string, currentUser: { id: string, userName: string }) => {

    const { id: currentUserId, userName: currentUserName } = currentUser;

    const offer = await offerService.offerDetils(offerId);

    if (!offer) {
        throw new AppError(httpStatus.NOT_FOUND, "Offer does not exist");
    }

    if (offer.sellerId !== currentUserId) {
        throw new AppError(httpStatus.FORBIDDEN, "You are not authorized to accept this offer");
    }

    const items = await prisma.product.findMany({
        where: {
            id: { in: offer?.offerItems?.map(item => item.productId) },
            isDeleted: false,
            stock: { gt: 0 }
        },
        select: {
            id: true,
            finalPrice: true
        }
    });

    if (items.length !== offer?.offerItems?.length) {
        throw new AppError(httpStatus.BAD_REQUEST, "Some items are no longer available");
    }

    const updatedOffer = await prisma.offer.update({
        where: {
            id: offerId
        },
        data: {
            status: "ACCEPTED",
            actionAt: new Date(),
            expiredAt: moment().add(24, 'hours').toDate() // set expiration time to 24 hours from now
        }
    });

    const msg = await prisma.message.findFirst({
        where: {
            offerId: updatedOffer.id
        },
        include: {
            files: true,
            sender: {
                select: {
                    id: true,
                    picture: {
                        select: {
                            url: true
                        }
                    },
                    userName: true
                }
            },
            receiver: {
                select: {
                    id: true,
                    picture: {
                        select: {
                            url: true
                        }
                    },
                    userName: true
                }
            },
            offer: {
                include: {
                    offerItems: {
                        select: {
                            id: true,
                            product: {
                                select: {
                                    finalPrice: true,
                                    stock: true,
                                    id: true,
                                    title: true,
                                    donation_percent: true,
                                    images: {
                                        take: 1,
                                        select: {
                                            id: true,
                                            url: true
                                        }
                                    }
                                }
                            }
                        }
                    },
                    seller: {
                        select: {
                            userName: true,
                            picture: {
                                select: {
                                    url: true
                                }
                            }
                        }
                    }
                }
            },
            chat: true
        }
    })

    if (msg) {
        UpdateMessageHandle((global as any).socketio, { ...msg, user1Id: msg?.chat?.user1Id, user2Id: msg?.chat?.user2Id }, () => { })
    }

    //send notification to the buyer about the offer
    await notificationQueue.add(jobs.notification, {
        allowPushNotification: true,
        payload: {
            title: `Offer accepted.`,
            message: `Your placed offer has been accepted! Complete the purchase within 24 hours, as the accepted offer will expire after 24 hours.`,
            actorId: currentUserId,
            receiverId: offer?.buyerId,
            entityId: msg?.chatId || msg?.id || currentUserName,
            entityType: "OFFER",
            entityImgs: offer?.offerItems?.map(i => i?.product?.images[0]?.url),
            type: "OFFER_ACCEPTED",
            fcmToken: offer?.buyer?.fcmToken,
            groupKeyId: offer?.id,
        }
    });

    //dlt the offer cache
    const offerCacheKey = await redisKeys.offerItemsKey({ offerId: updatedOffer?.id });
    await redisPub.del(offerCacheKey);

    return;

}

const declineOfferAsSeller = async (payload: { offerId: string }, currentUser: { id: string, userName: string }) => {

    const { offerId } = payload;
    const { id: currentUserId, userName: currentUserName } = currentUser;

    const offer = await offerService.offerDetils(offerId);

    if (!offer) {
        throw new AppError(httpStatus.NOT_FOUND, "Offer does not exist");
    }

    if (offer.sellerId !== currentUserId) {
        throw new AppError(httpStatus.FORBIDDEN, "You are not authorized to accept this offer");
    }

    const items = await prisma.product.findMany({
        where: {
            id: { in: offer?.offerItems?.map(item => item.product.id) },
            isDeleted: false,
            stock: { gt: 0 }
        },
        select: {
            id: true,
            finalPrice: true
        }
    });

    if (items.length !== offer?.offerItems?.length) {
        throw new AppError(httpStatus.BAD_REQUEST, "Some items are no longer available");
    }

    const productIds = items.map(p => p?.id);

    const chat = await chatService.createChat({ currentUserId: offer?.sellerId, user2Id: offer?.buyerId, products: productIds });

    const result = await prisma.$transaction(async (tx) => {

        // Reject the existing offer
        const rejectedOffer = await tx.offer.update({
            where: {
                id: offerId
            },
            data: {
                status: "REJECTED"
            }
        });

        // Create a message to notify the buyer about the counter offer
        const msg = await tx.message.findFirst({
            where: {
                receiverId: offer?.buyerId,
                senderId: offer?.sellerId,
                offerId: rejectedOffer?.id,
                chatId: chat?.id,
                type: "OFFER"
            },
            include: {
                files: true,
                sender: {
                    select: {
                        id: true,
                        picture: {
                            select: {
                                url: true
                            }
                        },
                        userName: true
                    }
                },
                receiver: {
                    select: {
                        id: true,
                        picture: {
                            select: {
                                url: true
                            }
                        },
                        userName: true
                    }
                },
                offer: {
                    include: {
                        offerItems: {
                            select: {
                                id: true,
                                product: {
                                    select: {
                                        finalPrice: true,
                                        stock: true,
                                        id: true,
                                        title: true,
                                        donation_percent: true,
                                        images: {
                                            take: 1,
                                            select: {
                                                id: true,
                                                url: true
                                            }
                                        }
                                    }
                                }
                            }
                        },
                        seller: {
                            select: {
                                userName: true,
                                picture: {
                                    select: {
                                        url: true
                                    }
                                }
                            }
                        }
                    }
                }
            }
        })

        return { newMsg: msg, rejectedOffer };

    })

    //sending socket message to buyer about old offer rejection
    if (result?.rejectedOffer) {
        const oldMsg = await prisma.message.findFirst({
            where: {
                offerId: result?.rejectedOffer.id
            },
            include: {
                files: true,
                sender: {
                    select: {
                        id: true,
                        picture: {
                            select: {
                                url: true
                            }
                        },
                        userName: true
                    }
                },
                receiver: {
                    select: {
                        id: true,
                        picture: {
                            select: {
                                url: true
                            }
                        },
                        userName: true
                    }
                },
                offer: {
                    include: {
                        offerItems: {
                            select: {
                                id: true,
                                product: {
                                    select: {
                                        finalPrice: true,
                                        stock: true,
                                        id: true,
                                        title: true,
                                        donation_percent: true,
                                        images: {
                                            take: 1,
                                            select: {
                                                id: true,
                                                url: true
                                            }
                                        }
                                    }
                                }
                            }
                        },
                        seller: {
                            select: {
                                id: true,
                                userName: true,
                                picture: {
                                    select: {
                                        url: true
                                    }
                                }
                            }
                        },
                        buyer: {
                            select: {
                                fcmToken: true
                            }
                        }
                    }
                },
                chat: true
            }
        })
        if (oldMsg) {
            UpdateMessageHandle((global as any).socketio, { ...oldMsg, user1Id: oldMsg?.chat?.user1Id, user2Id: oldMsg?.chat?.user2Id }, () => { })
        }

        const sellerUserName = oldMsg?.offer?.seller?.userName;

        //send notification to the buyer about the offer
        await notificationQueue.add(jobs.notification, {
            allowPushNotification: true,
            payload: {
                title: `**${sellerUserName}** declined your offer`,
                message: `**${sellerUserName}** declined your offer after reviewing request.`,
                actorId: currentUserId,
                receiverId: offer?.buyerId,
                entityId: chat?.id,
                entityType: "OFFER",
                entityImgs: offer?.offerItems?.map(i => i?.product?.images[0]?.url),
                type: "OFFER_REJECTED",
                fcmToken: offer?.buyer?.fcmToken,
                groupKeyId: offer?.id
            }
        })
    }

    //dlt the offer cache
    const offerCacheKey = await redisKeys.offerItemsKey({ offerId: result?.rejectedOffer?.id });
    await redisPub.del(offerCacheKey);

    return;
}

const counterOfferAsSeller = async (payload: { offerId: string, offerPrice: number }, currentUser: { id: string, userName: string }) => {

    const { offerId, offerPrice } = payload;
    const { id: currentUserId, userName: currentUserName } = currentUser;

    const offer = await offerService.offerDetils(offerId);

    if (!offer) {
        throw new AppError(httpStatus.NOT_FOUND, "Offer does not exist");
    }

    if (offer.sellerId !== currentUserId) {
        throw new AppError(httpStatus.FORBIDDEN, "You are not authorized to accept this offer");
    }

    const items = await prisma.product.findMany({
        where: {
            id: { in: offer?.offerItems?.map(item => item.product.id) },
            isDeleted: false,
            stock: { gt: 0 }
        },
        select: {
            id: true,
            finalPrice: true
        }
    });

    if (items.length !== offer?.offerItems?.length) {
        throw new AppError(httpStatus.BAD_REQUEST, "Some items are no longer available");
    }

    const productIds = items.map(p => p?.id);

    const chat = await chatService.createChat({ currentUserId: offer?.sellerId, user2Id: offer?.buyerId, products: productIds });

    const result = await prisma.$transaction(async (tx) => {

        // Create a new offer with the counter offer price
        const newOffer = await tx.offer.create({
            data: {
                buyerId: offer.buyerId,
                sellerId: offer.sellerId,
                offeredPrice: offerPrice,
                actualPrice: items?.reduce((sum, p) => sum + p.finalPrice, 0),
                offerItems: {
                    create: items?.map(p => ({
                        productId: p?.id,
                        quantity: 1
                    }))
                },
                expiredAt: moment().add(24, 'hours').toDate(), // set expiration time to 24 hours from now
                sendByBuyer: false,
                status: "ACCEPTED"
            }
        });

        // Create a message to notify the buyer about the counter offer
        const msg = await tx.message.create({
            data: {
                receiverId: offer?.buyerId,
                senderId: offer?.sellerId,
                offerId: newOffer?.id,
                chatId: chat?.id,
                type: "OFFER"
            },
            include: {
                files: true,
                sender: {
                    select: {
                        id: true,
                        picture: {
                            select: {
                                url: true
                            }
                        },
                        userName: true
                    }
                },
                receiver: {
                    select: {
                        id: true,
                        picture: {
                            select: {
                                url: true
                            }
                        },
                        userName: true
                    }
                },
                offer: {
                    include: {
                        offerItems: {
                            select: {
                                id: true,
                                product: {
                                    select: {
                                        finalPrice: true,
                                        stock: true,
                                        id: true,
                                        title: true,
                                        donation_percent: true,
                                        images: {
                                            take: 1,
                                            select: {
                                                id: true,
                                                url: true
                                            }
                                        }
                                    }
                                }
                            }
                        },
                        seller: {
                            select: {
                                userName: true,
                                picture: {
                                    select: {
                                        url: true
                                    }
                                }
                            }
                        }
                    }
                }
            }
        })

        return { newMsg: msg, newOffer };

    })

    //sending socket message to buyer about new offer
    SendMessageHandle((global as any).socketio, { ...result?.newMsg, user1Id: chat?.user1Id, user2Id: chat?.user2Id }, () => { });

    //send notification to the buyer about the offer
    await notificationQueue.add(jobs.notification, {
        allowPushNotification: true,
        payload: {
            title: `**${currentUserName}** sent you a counter offer`,
            message: `**${currentUserName}** sent you a counter offer after reviewing your offer.`,
            actorId: currentUserId,
            receiverId: offer?.buyerId,
            entityId: chat?.id,
            entityType: "OFFER",
            entityImgs: offer?.offerItems?.map(i => i?.product?.images[0]?.url),
            type: "OFFER_RECEIVED",
            fcmToken: offer?.buyer?.fcmToken,
            groupKeyId: offer?.id
        }
    })

    //dlt the offer cache
    const offerCacheKey = await redisKeys.offerItemsKey({ offerId: result?.newOffer?.id });
    await redisPub.del(offerCacheKey);

    return;
}

const dltAProduct = async (productId: string, currentUser: { id: string, userName: string, role: string }) => {
    const { id: currentUserId, userName: currentUserName } = currentUser;

    const product = await prisma.product.findFirst({
        where: {
            id: productId,
            isDeleted: false
        }
    });
    if (!product) {
        throw new AppError(httpStatus.NOT_FOUND, "Product does not exist");
    }

    //check if the product belongs to the current user
    if (product.userId !== currentUserId && currentUser.role !== Role.ADMIN) {
        throw new AppError(httpStatus.FORBIDDEN, "You are not authorized to delete this listing");
    }

    await prisma.product.update({
        where: {
            id: productId
        },
        data: {
            isDeleted: true
        }
    });

    //increment redis product version for cache invalidation
    await redisKeys.incrementProductsVersion();
}

const markProductSold = async (productId: string, currentUser: { id: string, userName: string, role: string }) => {
    const product = await prisma.product.findFirst({
        where: {
            id: productId,
            isDeleted: false
        },
        select: { id: true, userId: true, stock: true }
    });
    if (!product) {
        throw new AppError(httpStatus.NOT_FOUND, "Product does not exist");
    }

    //check if the product belongs to the current user
    if (product.userId !== currentUser.id && currentUser.role !== Role.ADMIN) {
        throw new AppError(httpStatus.FORBIDDEN, "You are not authorized to update this listing");
    }

    if (product.stock < 1) {
        throw new AppError(httpStatus.CONFLICT, "This listing is already marked as sold");
    }

    await prisma.product.update({
        where: { id: productId },
        data: { stock: 0 }
    });

    //increment redis product version for cache invalidation
    await redisKeys.incrementProductsVersion();
}

export const productService = {
    addNewProduct,
    markProductSold,

    allProducts,
    authenticateProducts,
    newArrivalProducts,
    productDetails,

    productsByUserName,
    productsByUserId,
    dltAProduct,

    getViewKey,

    recentViewProducts,
    trendingProducts,
    topSellingProducts,
    recomendedProducts,
    similarProductsFromSeller,
    donationSupportByProduct,
    sameCategoryProducts,
    sameColorProducts,
    productStats,
    dropPriceForAProduct,

    makeAnOfferAsBuyer,
    acceptOfferAsSeller,
    counterOfferAsSeller,
    declineOfferAsSeller
}