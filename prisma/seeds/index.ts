import prisma from "../../src/shared/prisma";
import { BandgeSeed } from "./badge.seed";
import { BrandmaterialySeed } from "./brandMaterial.seed";
import { CategorySeed } from "./category.seed";
import { KeywordSeed } from "./keyword.seed";
import { SizeSeed } from "./size.seed";
import { UserSeed } from "./user.seed";

async function main() {

    // await BandgeSeed(prisma);

    // await CategorySeed(prisma);

    // await KeywordSeed(prisma);

    // await UserSeed(prisma);

    // await BrandmaterialySeed(prisma);

    // await SizeSeed(prisma);

    const mensTaloring = [
        {
            "title": "32S",
            "UK": "32S",
            "US": "32S",
            "EU": "42S",
            "FR": null,
            "IT": "42S"
        },
        {
            "title": "32R",
            "UK": "32R",
            "US": "32R",
            "EU": "42R",
            "FR": null,
            "IT": "42R"
        },
        {
            "title": "32L",
            "UK": "32L",
            "US": "32L",
            "EU": "42L",
            "FR": null,
            "IT": "42L"
        },
        {
            "title": "32",
            "UK": "32",
            "US": "32",
            "EU": "42",
            "FR": null,
            "IT": "42"
        },
        {
            "title": "34S",
            "UK": "34S",
            "US": "34S",
            "EU": "44S",
            "FR": null,
            "IT": "44S"
        },
        {
            "title": "34R",
            "UK": "34R",
            "US": "34R",
            "EU": "44R",
            "FR": null,
            "IT": "44R"
        },
        {
            "title": "34L",
            "UK": "34L",
            "US": "34L",
            "EU": "44L",
            "FR": null,
            "IT": "44L"
        },
        {
            "title": "34",
            "UK": "34",
            "US": "34",
            "EU": "44",
            "FR": null,
            "IT": "44"
        },
        {
            "title": "36S",
            "UK": "36S",
            "US": "36S",
            "EU": "46S",
            "FR": null,
            "IT": "46S"
        },
        {
            "title": "36R",
            "UK": "36R",
            "US": "36R",
            "EU": "46R",
            "FR": null,
            "IT": "46R"
        },
        {
            "title": "36L",
            "UK": "36L",
            "US": "36L",
            "EU": "46L",
            "FR": null,
            "IT": "46L"
        },
        {
            "title": "36",
            "UK": "36",
            "US": "36",
            "EU": "46",
            "FR": null,
            "IT": "46"
        },
        {
            "title": "38S",
            "UK": "38S",
            "US": "38S",
            "EU": "48S",
            "FR": null,
            "IT": "48S"
        },
        {
            "title": "38R",
            "UK": "38R",
            "US": "38R",
            "EU": "48R",
            "FR": null,
            "IT": "48R"
        },
        {
            "title": "38L",
            "UK": "38L",
            "US": "38L",
            "EU": "48L",
            "FR": null,
            "IT": "48L"
        },
        {
            "title": "38",
            "UK": "38",
            "US": "38",
            "EU": "48",
            "FR": null,
            "IT": "48"
        },
        {
            "title": "40S",
            "UK": "40S",
            "US": "40S",
            "EU": "50S",
            "FR": null,
            "IT": "50S"
        },
        {
            "title": "40R",
            "UK": "40R",
            "US": "40R",
            "EU": "50R",
            "FR": null,
            "IT": "50R"
        },
        {
            "title": "40L",
            "UK": "40L",
            "US": "40L",
            "EU": "50L",
            "FR": null,
            "IT": "50L"
        },
        {
            "title": "40",
            "UK": "40",
            "US": "40",
            "EU": "50",
            "FR": null,
            "IT": "50"
        },
        {
            "title": "42S",
            "UK": "42S",
            "US": "42S",
            "EU": "52S",
            "FR": null,
            "IT": "52S"
        },
        {
            "title": "42R",
            "UK": "42R",
            "US": "42R",
            "EU": "52R",
            "FR": null,
            "IT": "52R"
        },
        {
            "title": "42L",
            "UK": "42L",
            "US": "42L",
            "EU": "52L",
            "FR": null,
            "IT": "52L"
        },
        {
            "title": "42",
            "UK": "42",
            "US": "42",
            "EU": "52",
            "FR": null,
            "IT": "52"
        },
        {
            "title": "44S",
            "UK": "44S",
            "US": "44S",
            "EU": "54S",
            "FR": null,
            "IT": "54S"
        },
        {
            "title": "44R",
            "UK": "44R",
            "US": "44R",
            "EU": "54R",
            "FR": null,
            "IT": "54R"
        },
        {
            "title": "44L",
            "UK": "44L",
            "US": "44L",
            "EU": "54L",
            "FR": null,
            "IT": "54L"
        },
        {
            "title": "44",
            "UK": "44",
            "US": "44",
            "EU": "54",
            "FR": null,
            "IT": "54"
        },
        {
            "title": "46S",
            "UK": "46S",
            "US": "46S",
            "EU": "56S",
            "FR": null,
            "IT": "56S"
        },
        {
            "title": "46R",
            "UK": "46R",
            "US": "46R",
            "EU": "56R",
            "FR": null,
            "IT": "56R"
        },
        {
            "title": "46L",
            "UK": "46L",
            "US": "46L",
            "EU": "56L",
            "FR": null,
            "IT": "56L"
        },
        {
            "title": "46",
            "UK": "46",
            "US": "46",
            "EU": "56",
            "FR": null,
            "IT": "56"
        },
        {
            "title": "48S",
            "UK": "48S",
            "US": "48S",
            "EU": "58S",
            "FR": null,
            "IT": "58S"
        },
        {
            "title": "48R",
            "UK": "48R",
            "US": "48R",
            "EU": "58R",
            "FR": null,
            "IT": "58R"
        },
        {
            "title": "48L",
            "UK": "48L",
            "US": "48L",
            "EU": "58L",
            "FR": null,
            "IT": "58L"
        },
        {
            "title": "48",
            "UK": "48",
            "US": "48",
            "EU": "58",
            "FR": null,
            "IT": "58"
        },
        {
            "title": "50S",
            "UK": "50S",
            "US": "50S",
            "EU": "60S",
            "FR": null,
            "IT": "60S"
        },
        {
            "title": "50R",
            "UK": "50R",
            "US": "50R",
            "EU": "60R",
            "FR": null,
            "IT": "60R"
        },
        {
            "title": "50L",
            "UK": "50L",
            "US": "50L",
            "EU": "60L",
            "FR": null,
            "IT": "60L"
        },
        {
            "title": "50",
            "UK": "50",
            "US": "50",
            "EU": "60",
            "FR": null,
            "IT": "60"
        },
        {
            "title": "52S",
            "UK": "52S",
            "US": "52S",
            "EU": "62S",
            "FR": null,
            "IT": "62S"
        },
        {
            "title": "52R",
            "UK": "52R",
            "US": "52R",
            "EU": "62R",
            "FR": null,
            "IT": "62R"
        },
        {
            "title": "52L",
            "UK": "52L",
            "US": "52L",
            "EU": "62L",
            "FR": null,
            "IT": "62L"
        },
        {
            "title": "52",
            "UK": "52",
            "US": "52",
            "EU": "62",
            "FR": null,
            "IT": "62"
        },
        {
            "title": "54S",
            "UK": "54S",
            "US": "54S",
            "EU": "64S",
            "FR": null,
            "IT": "64S"
        },
        {
            "title": "54R",
            "UK": "54R",
            "US": "54R",
            "EU": "64R",
            "FR": null,
            "IT": "64R"
        },
        {
            "title": "54L",
            "UK": "54L",
            "US": "54L",
            "EU": "64L",
            "FR": null,
            "IT": "64L"
        },
        {
            "title": "54",
            "UK": "54",
            "US": "54",
            "EU": "64",
            "FR": null,
            "IT": "64"
        },
        {
            "title": "56S",
            "UK": "56S",
            "US": "56S",
            "EU": "66S",
            "FR": null,
            "IT": "66S"
        },
        {
            "title": "56R",
            "UK": "56R",
            "US": "56R",
            "EU": "66R",
            "FR": null,
            "IT": "66R"
        },
        {
            "title": "56L",
            "UK": "56L",
            "US": "56L",
            "EU": "66L",
            "FR": null,
            "IT": "66L"
        },
        {
            "title": "56",
            "UK": "56",
            "US": "56",
            "EU": "66",
            "FR": null,
            "IT": "66"
        },
        {
            "title": "58S",
            "UK": "58S",
            "US": "58S",
            "EU": "68S",
            "FR": null,
            "IT": "68S"
        },
        {
            "title": "58R",
            "UK": "58R",
            "US": "58R",
            "EU": "68R",
            "FR": null,
            "IT": "68R"
        },
        {
            "title": "58L",
            "UK": "58L",
            "US": "58L",
            "EU": "68L",
            "FR": null,
            "IT": "68L"
        },
        {
            "title": "58",
            "UK": "58",
            "US": "58",
            "EU": "68",
            "FR": null,
            "IT": "68"
        },
        {
            "title": "60S",
            "UK": "60S",
            "US": "60S",
            "EU": "70S",
            "FR": null,
            "IT": "70S"
        },
        {
            "title": "60R",
            "UK": "60R",
            "US": "60R",
            "EU": "70R",
            "FR": null,
            "IT": "70R"
        },
        {
            "title": "60L",
            "UK": "60L",
            "US": "60L",
            "EU": "70L",
            "FR": null,
            "IT": "70L"
        },
        {
            "title": "60",
            "UK": "60",
            "US": "60",
            "EU": "70",
            "FR": null,
            "IT": "70"
        }
    ];

    //create new tailoring sizes
    await prisma.sizeGroup.create({
        data: { groupName: "Mens Tailoring", sizes: { createMany: { data: mensTaloring } } }
    })

    console.log("Sizescreated");

}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });