import httpStatus from "http-status";
import prisma from "../../shared/prisma";
import { Prisma } from "../../../generated/prisma/client";
import AppError from "../../error/AppError";
import { categoryService } from "../category/category.service";

// seller-created brands (isCustom) stay off the lists; only the admin brands page asks for them
const brands = async (query: Record<string, unknown>, options: { includeCustom?: boolean } = {}) => {

    const AndConditions: Prisma.BrandWhereInput[] = options.includeCustom ? [] : [{ isCustom: false }];

    // const { categoryId } = query;

    // if (categoryId) {

    //     const childCategoryIds = await categoryService.getChildChain(categoryId as string);

    //     if (childCategoryIds?.length > 0) {
    //         AndConditions.push({
    //             brandByCategories: {
    //                 some: {
    //                     categoryId: { in: childCategoryIds.map((category) => category.id) }
    //                 }
    //             }
    //         });
    //     } else {
    //         AndConditions.push({
    //             brandByCategories: {
    //                 some: {
    //                     categoryId: categoryId
    //                 }
    //             }
    //         });
    //     }
    // }

    const whereConditions: Prisma.BrandWhereInput = AndConditions.length > 0 ? { AND: AndConditions } : {};

    const result = await prisma.brand.findMany({
        where: whereConditions,
        distinct: "id",
        orderBy : {
            name : "asc"
        }
    })

    return result;
}

const addNewBrand = async (payload: { name: string }) => {
    const res = await prisma.brand.create({ data: { name: payload?.name } });
    return res;
}

const dleBrand = async (brandId: string) => {
    const brand = await prisma.brand.findUnique({ where: { id: brandId }, select: { id: true } });
    if (!brand) throw new AppError(httpStatus.NOT_FOUND, "Brand not found");

    // Product.brand cascades on delete, so a brand in use (soft-deleted products included) would take its listings with it
    const used = await prisma.product.count({ where: { brandId } });
    if (used > 0) throw new AppError(httpStatus.CONFLICT, "Cannot delete: this brand is used by products");

    const res = await prisma.brand.delete({ where: { id: brandId } });
    return res;
}

const assignBrandToCategory = async (payload: { categoryId: string, brandId: string }[]) => {

    const res = await prisma.brandByCategory.createMany({ data: payload });
    return res;
}

const rmvBrandFromCategory = async (payload: { categoryId: string, brandId: string }) => {

    const res = await prisma.brandByCategory.delete({
        where: {
            categoryId_brandId: { categoryId: payload?.categoryId, brandId: payload?.brandId }
        }
    });
    return res;
}

export type ProductBrandInput = { id?: string | null; name?: string | null };

// either an existing brand (brandId) or the name of a new custom brand to create with the product
type ResolvedProductBrand = { brandId: string; customBrand?: undefined } | { brandId?: undefined; customBrand: { name: string } };

const resolveProductBrand = async (brand: ProductBrandInput): Promise<ResolvedProductBrand> => {
    if (brand.id) {
        const existing = await prisma.brand.findUnique({ where: { id: brand.id }, select: { id: true } });
        if (!existing) throw new AppError(httpStatus.NOT_FOUND, "Selected brand doesn't exist");
        return { brandId: existing.id };
    }

    const name = brand.name?.trim();
    if (!name) throw new AppError(httpStatus.BAD_REQUEST, "Brand is required");

    // reuse a brand with the same name (system brands first) instead of creating a duplicate
    const sameName = await prisma.brand.findFirst({
        where: { name: { equals: name, mode: "insensitive" } },
        orderBy: { isCustom: "asc" },
        select: { id: true },
    });
    if (sameName) return { brandId: sameName.id };

    return { customBrand: { name } };
};

export const brandService = {
    brands,
    resolveProductBrand,
    addNewBrand,
    dleBrand,
    assignBrandToCategory,
    rmvBrandFromCategory
}