import { PrismaClient } from "@prisma/client";
import { Prisma } from "../../generated/prisma/client";


export async function SizeSeed(prisma: PrismaClient) {

    const letterSizes = [
        {
            "title": "XXXS",
            "UK": "XXXS",
            "US": "XXXS",
            "EU": "XXXS",
            "FR": "XXXS",
            "IT": "XXXS"
        },
        {
            "title": "XXS",
            "UK": "XXS",
            "US": "XXS",
            "EU": "XXS",
            "FR": "XXS",
            "IT": "XXS"
        },
        {
            "title": "XS",
            "UK": "XS",
            "US": "XS",
            "EU": "XS",
            "FR": "XS",
            "IT": "XS"
        },
        {
            "title": "S",
            "UK": "S",
            "US": "S",
            "EU": "S",
            "FR": "S",
            "IT": "S"
        },
        {
            "title": "M",
            "UK": "M",
            "US": "M",
            "EU": "M",
            "FR": "M",
            "IT": "M"
        },
        {
            "title": "L",
            "UK": "L",
            "US": "L",
            "EU": "L",
            "FR": "L",
            "IT": "L"
        },
        {
            "title": "XL",
            "UK": "XL",
            "US": "XL",
            "EU": "XL",
            "FR": "XL",
            "IT": "XL"
        },
        {
            "title": "XXL",
            "UK": "XXL",
            "US": "XXL",
            "EU": "XXL",
            "FR": "XXL",
            "IT": "XXL"
        },
        {
            "title": "XXXL",
            "UK": "XXXL",
            "US": "XXXL",
            "EU": "XXXL",
            "FR": "XXXL",
            "IT": "XXXL"
        },
        {
            "title": "4XL",
            "UK": "4XL",
            "US": "4XL",
            "EU": "4XL",
            "FR": "4XL",
            "IT": "4XL"
        },
        {
            "title": "5XL",
            "UK": "5XL",
            "US": "5XL",
            "EU": "5XL",
            "FR": "5XL",
            "IT": "5XL"
        }
    ];
    // Women's clothing. UK 6-24 rows are the approved mapping rows (EU kept separate, no EU mapping). The remaining single-column rows complete the selectable ranges (UK 4-32, US 0-28, EU 32-60, FR 32-60, IT 36-64) and use exact filtering only.
    const womensClothing = [
        {
            "title": "6",
            "UK": "6",
            "US": "2",
            "EU": null,
            "FR": "34",
            "IT": "38"
        },
        {
            "title": "8",
            "UK": "8",
            "US": "4",
            "EU": null,
            "FR": "36",
            "IT": "40"
        },
        {
            "title": "10",
            "UK": "10",
            "US": "6",
            "EU": null,
            "FR": "38",
            "IT": "42"
        },
        {
            "title": "12",
            "UK": "12",
            "US": "8",
            "EU": null,
            "FR": "40",
            "IT": "44"
        },
        {
            "title": "14",
            "UK": "14",
            "US": "10",
            "EU": null,
            "FR": "42",
            "IT": "46"
        },
        {
            "title": "16",
            "UK": "16",
            "US": "12",
            "EU": null,
            "FR": "44",
            "IT": "48"
        },
        {
            "title": "18",
            "UK": "18",
            "US": "14",
            "EU": null,
            "FR": "46",
            "IT": "50"
        },
        {
            "title": "20",
            "UK": "20",
            "US": "16",
            "EU": null,
            "FR": "48",
            "IT": "52"
        },
        {
            "title": "22",
            "UK": "22",
            "US": "18",
            "EU": null,
            "FR": "50",
            "IT": "54"
        },
        {
            "title": "24",
            "UK": "24",
            "US": "20",
            "EU": null,
            "FR": "52",
            "IT": "56"
        },
        {
            "title": "4",
            "UK": "4",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "26",
            "UK": "26",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "28",
            "UK": "28",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "30",
            "UK": "30",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "32",
            "UK": "32",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "0",
            "UK": null,
            "US": "0",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "22",
            "UK": null,
            "US": "22",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "24",
            "UK": null,
            "US": "24",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "26",
            "UK": null,
            "US": "26",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "28",
            "UK": null,
            "US": "28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "32",
            "UK": null,
            "US": null,
            "EU": "32",
            "FR": null,
            "IT": null
        },
        {
            "title": "34",
            "UK": null,
            "US": null,
            "EU": "34",
            "FR": null,
            "IT": null
        },
        {
            "title": "36",
            "UK": null,
            "US": null,
            "EU": "36",
            "FR": null,
            "IT": null
        },
        {
            "title": "38",
            "UK": null,
            "US": null,
            "EU": "38",
            "FR": null,
            "IT": null
        },
        {
            "title": "40",
            "UK": null,
            "US": null,
            "EU": "40",
            "FR": null,
            "IT": null
        },
        {
            "title": "42",
            "UK": null,
            "US": null,
            "EU": "42",
            "FR": null,
            "IT": null
        },
        {
            "title": "44",
            "UK": null,
            "US": null,
            "EU": "44",
            "FR": null,
            "IT": null
        },
        {
            "title": "46",
            "UK": null,
            "US": null,
            "EU": "46",
            "FR": null,
            "IT": null
        },
        {
            "title": "48",
            "UK": null,
            "US": null,
            "EU": "48",
            "FR": null,
            "IT": null
        },
        {
            "title": "50",
            "UK": null,
            "US": null,
            "EU": "50",
            "FR": null,
            "IT": null
        },
        {
            "title": "52",
            "UK": null,
            "US": null,
            "EU": "52",
            "FR": null,
            "IT": null
        },
        {
            "title": "54",
            "UK": null,
            "US": null,
            "EU": "54",
            "FR": null,
            "IT": null
        },
        {
            "title": "56",
            "UK": null,
            "US": null,
            "EU": "56",
            "FR": null,
            "IT": null
        },
        {
            "title": "58",
            "UK": null,
            "US": null,
            "EU": "58",
            "FR": null,
            "IT": null
        },
        {
            "title": "60",
            "UK": null,
            "US": null,
            "EU": "60",
            "FR": null,
            "IT": null
        },
        {
            "title": "32",
            "UK": null,
            "US": null,
            "EU": null,
            "FR": "32",
            "IT": null
        },
        {
            "title": "54",
            "UK": null,
            "US": null,
            "EU": null,
            "FR": "54",
            "IT": null
        },
        {
            "title": "56",
            "UK": null,
            "US": null,
            "EU": null,
            "FR": "56",
            "IT": null
        },
        {
            "title": "58",
            "UK": null,
            "US": null,
            "EU": null,
            "FR": "58",
            "IT": null
        },
        {
            "title": "60",
            "UK": null,
            "US": null,
            "EU": null,
            "FR": "60",
            "IT": null
        },
        {
            "title": "36",
            "UK": null,
            "US": null,
            "EU": null,
            "FR": null,
            "IT": "36"
        },
        {
            "title": "58",
            "UK": null,
            "US": null,
            "EU": null,
            "FR": null,
            "IT": "58"
        },
        {
            "title": "60",
            "UK": null,
            "US": null,
            "EU": null,
            "FR": null,
            "IT": "60"
        },
        {
            "title": "62",
            "UK": null,
            "US": null,
            "EU": null,
            "FR": null,
            "IT": "62"
        },
        {
            "title": "64",
            "UK": null,
            "US": null,
            "EU": null,
            "FR": null,
            "IT": "64"
        }
    ];
    // Men's tailoring (blazers / suit jackets), chest sizes. FR has no supported conversion. Jacket length (Short / Regular / Long / Not specified) is captured separately.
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
    // Formal shirts. Collar in inches (13-20, 0.5 steps) with cm pairs where agreed; cm-only rows complete the 35-50 cm range in 1 cm steps. Please confirm the inch/cm pairs.
    const mansFormalShirt = [
        {
            "title": "13 in",
            "UK": "13 in",
            "US": "13 in",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "13.5 in",
            "UK": "13.5 in",
            "US": "13.5 in",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "14 in",
            "UK": "14 in",
            "US": "14 in",
            "EU": "36 cm",
            "FR": "36 cm",
            "IT": "36 cm"
        },
        {
            "title": "14.5 in",
            "UK": "14.5 in",
            "US": "14.5 in",
            "EU": "37 cm",
            "FR": "37 cm",
            "IT": "37 cm"
        },
        {
            "title": "15 in",
            "UK": "15 in",
            "US": "15 in",
            "EU": "38 cm",
            "FR": "38 cm",
            "IT": "38 cm"
        },
        {
            "title": "15.5 in",
            "UK": "15.5 in",
            "US": "15.5 in",
            "EU": "39 cm",
            "FR": "39 cm",
            "IT": "39 cm"
        },
        {
            "title": "16 in",
            "UK": "16 in",
            "US": "16 in",
            "EU": "41 cm",
            "FR": "41 cm",
            "IT": "41 cm"
        },
        {
            "title": "16.5 in",
            "UK": "16.5 in",
            "US": "16.5 in",
            "EU": "42 cm",
            "FR": "42 cm",
            "IT": "42 cm"
        },
        {
            "title": "17 in",
            "UK": "17 in",
            "US": "17 in",
            "EU": "43 cm",
            "FR": "43 cm",
            "IT": "43 cm"
        },
        {
            "title": "17.5 in",
            "UK": "17.5 in",
            "US": "17.5 in",
            "EU": "44 cm",
            "FR": "44 cm",
            "IT": "44 cm"
        },
        {
            "title": "18 in",
            "UK": "18 in",
            "US": "18 in",
            "EU": "46 cm",
            "FR": "46 cm",
            "IT": "46 cm"
        },
        {
            "title": "18.5 in",
            "UK": "18.5 in",
            "US": "18.5 in",
            "EU": "47 cm",
            "FR": "47 cm",
            "IT": "47 cm"
        },
        {
            "title": "19 in",
            "UK": "19 in",
            "US": "19 in",
            "EU": "48 cm",
            "FR": "48 cm",
            "IT": "48 cm"
        },
        {
            "title": "19.5 in",
            "UK": "19.5 in",
            "US": "19.5 in",
            "EU": "50 cm",
            "FR": "50 cm",
            "IT": "50 cm"
        },
        {
            "title": "20 in",
            "UK": "20 in",
            "US": "20 in",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "35 cm",
            "UK": null,
            "US": null,
            "EU": "35 cm",
            "FR": "35 cm",
            "IT": "35 cm"
        },
        {
            "title": "40 cm",
            "UK": null,
            "US": null,
            "EU": "40 cm",
            "FR": "40 cm",
            "IT": "40 cm"
        },
        {
            "title": "45 cm",
            "UK": null,
            "US": null,
            "EU": "45 cm",
            "FR": "45 cm",
            "IT": "45 cm"
        },
        {
            "title": "49 cm",
            "UK": null,
            "US": null,
            "EU": "49 cm",
            "FR": "49 cm",
            "IT": "49 cm"
        }
    ];
    // Men's trousers. Each waist size is listed first on its own (for unknown inside leg), followed by its waist/inside leg sizes. No EU/FR/IT conversion until trouser-specific mappings are approved; exact filtering by waist and/or inside leg.
    const menPants = [
        {
            "title": "W26",
            "UK": "W26",
            "US": "W26",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W26/L28",
            "UK": "W26/L28",
            "US": "W26/L28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W26/L30",
            "UK": "W26/L30",
            "US": "W26/L30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W26/L32",
            "UK": "W26/L32",
            "US": "W26/L32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W26/L34",
            "UK": "W26/L34",
            "US": "W26/L34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W26/L36",
            "UK": "W26/L36",
            "US": "W26/L36",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W28",
            "UK": "W28",
            "US": "W28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W28/L28",
            "UK": "W28/L28",
            "US": "W28/L28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W28/L30",
            "UK": "W28/L30",
            "US": "W28/L30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W28/L32",
            "UK": "W28/L32",
            "US": "W28/L32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W28/L34",
            "UK": "W28/L34",
            "US": "W28/L34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W28/L36",
            "UK": "W28/L36",
            "US": "W28/L36",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W30",
            "UK": "W30",
            "US": "W30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W30/L28",
            "UK": "W30/L28",
            "US": "W30/L28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W30/L30",
            "UK": "W30/L30",
            "US": "W30/L30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W30/L32",
            "UK": "W30/L32",
            "US": "W30/L32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W30/L34",
            "UK": "W30/L34",
            "US": "W30/L34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W30/L36",
            "UK": "W30/L36",
            "US": "W30/L36",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W32",
            "UK": "W32",
            "US": "W32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W32/L28",
            "UK": "W32/L28",
            "US": "W32/L28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W32/L30",
            "UK": "W32/L30",
            "US": "W32/L30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W32/L32",
            "UK": "W32/L32",
            "US": "W32/L32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W32/L34",
            "UK": "W32/L34",
            "US": "W32/L34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W32/L36",
            "UK": "W32/L36",
            "US": "W32/L36",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W34",
            "UK": "W34",
            "US": "W34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W34/L28",
            "UK": "W34/L28",
            "US": "W34/L28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W34/L30",
            "UK": "W34/L30",
            "US": "W34/L30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W34/L32",
            "UK": "W34/L32",
            "US": "W34/L32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W34/L34",
            "UK": "W34/L34",
            "US": "W34/L34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W34/L36",
            "UK": "W34/L36",
            "US": "W34/L36",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W36",
            "UK": "W36",
            "US": "W36",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W36/L28",
            "UK": "W36/L28",
            "US": "W36/L28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W36/L30",
            "UK": "W36/L30",
            "US": "W36/L30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W36/L32",
            "UK": "W36/L32",
            "US": "W36/L32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W36/L34",
            "UK": "W36/L34",
            "US": "W36/L34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W36/L36",
            "UK": "W36/L36",
            "US": "W36/L36",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W38",
            "UK": "W38",
            "US": "W38",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W38/L28",
            "UK": "W38/L28",
            "US": "W38/L28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W38/L30",
            "UK": "W38/L30",
            "US": "W38/L30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W38/L32",
            "UK": "W38/L32",
            "US": "W38/L32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W38/L34",
            "UK": "W38/L34",
            "US": "W38/L34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W38/L36",
            "UK": "W38/L36",
            "US": "W38/L36",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W40",
            "UK": "W40",
            "US": "W40",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W40/L28",
            "UK": "W40/L28",
            "US": "W40/L28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W40/L30",
            "UK": "W40/L30",
            "US": "W40/L30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W40/L32",
            "UK": "W40/L32",
            "US": "W40/L32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W40/L34",
            "UK": "W40/L34",
            "US": "W40/L34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W40/L36",
            "UK": "W40/L36",
            "US": "W40/L36",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W42",
            "UK": "W42",
            "US": "W42",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W42/L28",
            "UK": "W42/L28",
            "US": "W42/L28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W42/L30",
            "UK": "W42/L30",
            "US": "W42/L30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W42/L32",
            "UK": "W42/L32",
            "US": "W42/L32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W42/L34",
            "UK": "W42/L34",
            "US": "W42/L34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W42/L36",
            "UK": "W42/L36",
            "US": "W42/L36",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W44",
            "UK": "W44",
            "US": "W44",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W44/L28",
            "UK": "W44/L28",
            "US": "W44/L28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W44/L30",
            "UK": "W44/L30",
            "US": "W44/L30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W44/L32",
            "UK": "W44/L32",
            "US": "W44/L32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W44/L34",
            "UK": "W44/L34",
            "US": "W44/L34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W44/L36",
            "UK": "W44/L36",
            "US": "W44/L36",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W46",
            "UK": "W46",
            "US": "W46",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W46/L28",
            "UK": "W46/L28",
            "US": "W46/L28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W46/L30",
            "UK": "W46/L30",
            "US": "W46/L30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W46/L32",
            "UK": "W46/L32",
            "US": "W46/L32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W46/L34",
            "UK": "W46/L34",
            "US": "W46/L34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W46/L36",
            "UK": "W46/L36",
            "US": "W46/L36",
            "EU": null,
            "FR": null,
            "IT": null
        }
    ];
    // Women's trousers. Each waist size is listed first on its own, followed by its waist/inside leg sizes (waist 23-36 in). No EU/FR/IT conversion; exact filtering by waist and/or inside leg.
    const womenPents = [
        {
            "title": "W23",
            "UK": "W23",
            "US": "W23",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W23/L28",
            "UK": "W23/L28",
            "US": "W23/L28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W23/L30",
            "UK": "W23/L30",
            "US": "W23/L30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W23/L32",
            "UK": "W23/L32",
            "US": "W23/L32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W23/L34",
            "UK": "W23/L34",
            "US": "W23/L34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W23/L36",
            "UK": "W23/L36",
            "US": "W23/L36",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W24",
            "UK": "W24",
            "US": "W24",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W24/L28",
            "UK": "W24/L28",
            "US": "W24/L28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W24/L30",
            "UK": "W24/L30",
            "US": "W24/L30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W24/L32",
            "UK": "W24/L32",
            "US": "W24/L32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W24/L34",
            "UK": "W24/L34",
            "US": "W24/L34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W24/L36",
            "UK": "W24/L36",
            "US": "W24/L36",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W25",
            "UK": "W25",
            "US": "W25",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W25/L28",
            "UK": "W25/L28",
            "US": "W25/L28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W25/L30",
            "UK": "W25/L30",
            "US": "W25/L30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W25/L32",
            "UK": "W25/L32",
            "US": "W25/L32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W25/L34",
            "UK": "W25/L34",
            "US": "W25/L34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W25/L36",
            "UK": "W25/L36",
            "US": "W25/L36",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W26",
            "UK": "W26",
            "US": "W26",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W26/L28",
            "UK": "W26/L28",
            "US": "W26/L28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W26/L30",
            "UK": "W26/L30",
            "US": "W26/L30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W26/L32",
            "UK": "W26/L32",
            "US": "W26/L32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W26/L34",
            "UK": "W26/L34",
            "US": "W26/L34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W26/L36",
            "UK": "W26/L36",
            "US": "W26/L36",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W27",
            "UK": "W27",
            "US": "W27",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W27/L28",
            "UK": "W27/L28",
            "US": "W27/L28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W27/L30",
            "UK": "W27/L30",
            "US": "W27/L30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W27/L32",
            "UK": "W27/L32",
            "US": "W27/L32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W27/L34",
            "UK": "W27/L34",
            "US": "W27/L34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W27/L36",
            "UK": "W27/L36",
            "US": "W27/L36",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W28",
            "UK": "W28",
            "US": "W28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W28/L28",
            "UK": "W28/L28",
            "US": "W28/L28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W28/L30",
            "UK": "W28/L30",
            "US": "W28/L30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W28/L32",
            "UK": "W28/L32",
            "US": "W28/L32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W28/L34",
            "UK": "W28/L34",
            "US": "W28/L34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W28/L36",
            "UK": "W28/L36",
            "US": "W28/L36",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W29",
            "UK": "W29",
            "US": "W29",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W29/L28",
            "UK": "W29/L28",
            "US": "W29/L28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W29/L30",
            "UK": "W29/L30",
            "US": "W29/L30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W29/L32",
            "UK": "W29/L32",
            "US": "W29/L32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W29/L34",
            "UK": "W29/L34",
            "US": "W29/L34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W29/L36",
            "UK": "W29/L36",
            "US": "W29/L36",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W30",
            "UK": "W30",
            "US": "W30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W30/L28",
            "UK": "W30/L28",
            "US": "W30/L28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W30/L30",
            "UK": "W30/L30",
            "US": "W30/L30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W30/L32",
            "UK": "W30/L32",
            "US": "W30/L32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W30/L34",
            "UK": "W30/L34",
            "US": "W30/L34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W30/L36",
            "UK": "W30/L36",
            "US": "W30/L36",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W31",
            "UK": "W31",
            "US": "W31",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W31/L28",
            "UK": "W31/L28",
            "US": "W31/L28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W31/L30",
            "UK": "W31/L30",
            "US": "W31/L30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W31/L32",
            "UK": "W31/L32",
            "US": "W31/L32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W31/L34",
            "UK": "W31/L34",
            "US": "W31/L34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W31/L36",
            "UK": "W31/L36",
            "US": "W31/L36",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W32",
            "UK": "W32",
            "US": "W32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W32/L28",
            "UK": "W32/L28",
            "US": "W32/L28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W32/L30",
            "UK": "W32/L30",
            "US": "W32/L30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W32/L32",
            "UK": "W32/L32",
            "US": "W32/L32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W32/L34",
            "UK": "W32/L34",
            "US": "W32/L34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W32/L36",
            "UK": "W32/L36",
            "US": "W32/L36",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W33",
            "UK": "W33",
            "US": "W33",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W33/L28",
            "UK": "W33/L28",
            "US": "W33/L28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W33/L30",
            "UK": "W33/L30",
            "US": "W33/L30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W33/L32",
            "UK": "W33/L32",
            "US": "W33/L32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W33/L34",
            "UK": "W33/L34",
            "US": "W33/L34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W33/L36",
            "UK": "W33/L36",
            "US": "W33/L36",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W34",
            "UK": "W34",
            "US": "W34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W34/L28",
            "UK": "W34/L28",
            "US": "W34/L28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W34/L30",
            "UK": "W34/L30",
            "US": "W34/L30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W34/L32",
            "UK": "W34/L32",
            "US": "W34/L32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W34/L34",
            "UK": "W34/L34",
            "US": "W34/L34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W34/L36",
            "UK": "W34/L36",
            "US": "W34/L36",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W35",
            "UK": "W35",
            "US": "W35",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W35/L28",
            "UK": "W35/L28",
            "US": "W35/L28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W35/L30",
            "UK": "W35/L30",
            "US": "W35/L30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W35/L32",
            "UK": "W35/L32",
            "US": "W35/L32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W35/L34",
            "UK": "W35/L34",
            "US": "W35/L34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W35/L36",
            "UK": "W35/L36",
            "US": "W35/L36",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W36",
            "UK": "W36",
            "US": "W36",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W36/L28",
            "UK": "W36/L28",
            "US": "W36/L28",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W36/L30",
            "UK": "W36/L30",
            "US": "W36/L30",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W36/L32",
            "UK": "W36/L32",
            "US": "W36/L32",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W36/L34",
            "UK": "W36/L34",
            "US": "W36/L34",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W36/L36",
            "UK": "W36/L36",
            "US": "W36/L36",
            "EU": null,
            "FR": null,
            "IT": null
        }
    ];
    // Men's footwear. UK 3-15, US 4-16 and EU 35-50 (0.5 steps) as independent options. Conversions are applied only where supported for the brand and footwear category.
    const menShoes = [
        {
            "title": "3",
            "UK": "3",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "3.5",
            "UK": "3.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "4",
            "UK": "4",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "4.5",
            "UK": "4.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "5",
            "UK": "5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "5.5",
            "UK": "5.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "6",
            "UK": "6",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "6.5",
            "UK": "6.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "7",
            "UK": "7",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "7.5",
            "UK": "7.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "8",
            "UK": "8",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "8.5",
            "UK": "8.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "9",
            "UK": "9",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "9.5",
            "UK": "9.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "10",
            "UK": "10",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "10.5",
            "UK": "10.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "11",
            "UK": "11",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "11.5",
            "UK": "11.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "12",
            "UK": "12",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "12.5",
            "UK": "12.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "13",
            "UK": "13",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "13.5",
            "UK": "13.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "14",
            "UK": "14",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "14.5",
            "UK": "14.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "15",
            "UK": "15",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "4",
            "UK": null,
            "US": "4",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "4.5",
            "UK": null,
            "US": "4.5",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "5",
            "UK": null,
            "US": "5",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "5.5",
            "UK": null,
            "US": "5.5",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "6",
            "UK": null,
            "US": "6",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "6.5",
            "UK": null,
            "US": "6.5",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "7",
            "UK": null,
            "US": "7",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "7.5",
            "UK": null,
            "US": "7.5",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "8",
            "UK": null,
            "US": "8",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "8.5",
            "UK": null,
            "US": "8.5",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "9",
            "UK": null,
            "US": "9",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "9.5",
            "UK": null,
            "US": "9.5",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "10",
            "UK": null,
            "US": "10",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "10.5",
            "UK": null,
            "US": "10.5",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "11",
            "UK": null,
            "US": "11",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "11.5",
            "UK": null,
            "US": "11.5",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "12",
            "UK": null,
            "US": "12",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "12.5",
            "UK": null,
            "US": "12.5",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "13",
            "UK": null,
            "US": "13",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "13.5",
            "UK": null,
            "US": "13.5",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "14",
            "UK": null,
            "US": "14",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "14.5",
            "UK": null,
            "US": "14.5",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "15",
            "UK": null,
            "US": "15",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "15.5",
            "UK": null,
            "US": "15.5",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "16",
            "UK": null,
            "US": "16",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "35",
            "UK": null,
            "US": null,
            "EU": "35",
            "FR": null,
            "IT": null
        },
        {
            "title": "35.5",
            "UK": null,
            "US": null,
            "EU": "35.5",
            "FR": null,
            "IT": null
        },
        {
            "title": "36",
            "UK": null,
            "US": null,
            "EU": "36",
            "FR": null,
            "IT": null
        },
        {
            "title": "36.5",
            "UK": null,
            "US": null,
            "EU": "36.5",
            "FR": null,
            "IT": null
        },
        {
            "title": "37",
            "UK": null,
            "US": null,
            "EU": "37",
            "FR": null,
            "IT": null
        },
        {
            "title": "37.5",
            "UK": null,
            "US": null,
            "EU": "37.5",
            "FR": null,
            "IT": null
        },
        {
            "title": "38",
            "UK": null,
            "US": null,
            "EU": "38",
            "FR": null,
            "IT": null
        },
        {
            "title": "38.5",
            "UK": null,
            "US": null,
            "EU": "38.5",
            "FR": null,
            "IT": null
        },
        {
            "title": "39",
            "UK": null,
            "US": null,
            "EU": "39",
            "FR": null,
            "IT": null
        },
        {
            "title": "39.5",
            "UK": null,
            "US": null,
            "EU": "39.5",
            "FR": null,
            "IT": null
        },
        {
            "title": "40",
            "UK": null,
            "US": null,
            "EU": "40",
            "FR": null,
            "IT": null
        },
        {
            "title": "40.5",
            "UK": null,
            "US": null,
            "EU": "40.5",
            "FR": null,
            "IT": null
        },
        {
            "title": "41",
            "UK": null,
            "US": null,
            "EU": "41",
            "FR": null,
            "IT": null
        },
        {
            "title": "41.5",
            "UK": null,
            "US": null,
            "EU": "41.5",
            "FR": null,
            "IT": null
        },
        {
            "title": "42",
            "UK": null,
            "US": null,
            "EU": "42",
            "FR": null,
            "IT": null
        },
        {
            "title": "42.5",
            "UK": null,
            "US": null,
            "EU": "42.5",
            "FR": null,
            "IT": null
        },
        {
            "title": "43",
            "UK": null,
            "US": null,
            "EU": "43",
            "FR": null,
            "IT": null
        },
        {
            "title": "43.5",
            "UK": null,
            "US": null,
            "EU": "43.5",
            "FR": null,
            "IT": null
        },
        {
            "title": "44",
            "UK": null,
            "US": null,
            "EU": "44",
            "FR": null,
            "IT": null
        },
        {
            "title": "44.5",
            "UK": null,
            "US": null,
            "EU": "44.5",
            "FR": null,
            "IT": null
        },
        {
            "title": "45",
            "UK": null,
            "US": null,
            "EU": "45",
            "FR": null,
            "IT": null
        },
        {
            "title": "45.5",
            "UK": null,
            "US": null,
            "EU": "45.5",
            "FR": null,
            "IT": null
        },
        {
            "title": "46",
            "UK": null,
            "US": null,
            "EU": "46",
            "FR": null,
            "IT": null
        },
        {
            "title": "46.5",
            "UK": null,
            "US": null,
            "EU": "46.5",
            "FR": null,
            "IT": null
        },
        {
            "title": "47",
            "UK": null,
            "US": null,
            "EU": "47",
            "FR": null,
            "IT": null
        },
        {
            "title": "47.5",
            "UK": null,
            "US": null,
            "EU": "47.5",
            "FR": null,
            "IT": null
        },
        {
            "title": "48",
            "UK": null,
            "US": null,
            "EU": "48",
            "FR": null,
            "IT": null
        },
        {
            "title": "48.5",
            "UK": null,
            "US": null,
            "EU": "48.5",
            "FR": null,
            "IT": null
        },
        {
            "title": "49",
            "UK": null,
            "US": null,
            "EU": "49",
            "FR": null,
            "IT": null
        },
        {
            "title": "49.5",
            "UK": null,
            "US": null,
            "EU": "49.5",
            "FR": null,
            "IT": null
        },
        {
            "title": "50",
            "UK": null,
            "US": null,
            "EU": "50",
            "FR": null,
            "IT": null
        }
    ];
    // Women's footwear. UK 2-10, US 4-12 and EU 34-44 (0.5 steps) as independent options. EU fractions (e.g. 39 1/3) via Other / Enter size manually.
    const womenShoes = [
        {
            "title": "2",
            "UK": "2",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "2.5",
            "UK": "2.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "3",
            "UK": "3",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "3.5",
            "UK": "3.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "4",
            "UK": "4",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "4.5",
            "UK": "4.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "5",
            "UK": "5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "5.5",
            "UK": "5.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "6",
            "UK": "6",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "6.5",
            "UK": "6.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "7",
            "UK": "7",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "7.5",
            "UK": "7.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "8",
            "UK": "8",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "8.5",
            "UK": "8.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "9",
            "UK": "9",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "9.5",
            "UK": "9.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "10",
            "UK": "10",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "4",
            "UK": null,
            "US": "4",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "4.5",
            "UK": null,
            "US": "4.5",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "5",
            "UK": null,
            "US": "5",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "5.5",
            "UK": null,
            "US": "5.5",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "6",
            "UK": null,
            "US": "6",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "6.5",
            "UK": null,
            "US": "6.5",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "7",
            "UK": null,
            "US": "7",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "7.5",
            "UK": null,
            "US": "7.5",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "8",
            "UK": null,
            "US": "8",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "8.5",
            "UK": null,
            "US": "8.5",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "9",
            "UK": null,
            "US": "9",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "9.5",
            "UK": null,
            "US": "9.5",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "10",
            "UK": null,
            "US": "10",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "10.5",
            "UK": null,
            "US": "10.5",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "11",
            "UK": null,
            "US": "11",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "11.5",
            "UK": null,
            "US": "11.5",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "12",
            "UK": null,
            "US": "12",
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "34",
            "UK": null,
            "US": null,
            "EU": "34",
            "FR": null,
            "IT": null
        },
        {
            "title": "34.5",
            "UK": null,
            "US": null,
            "EU": "34.5",
            "FR": null,
            "IT": null
        },
        {
            "title": "35",
            "UK": null,
            "US": null,
            "EU": "35",
            "FR": null,
            "IT": null
        },
        {
            "title": "35.5",
            "UK": null,
            "US": null,
            "EU": "35.5",
            "FR": null,
            "IT": null
        },
        {
            "title": "36",
            "UK": null,
            "US": null,
            "EU": "36",
            "FR": null,
            "IT": null
        },
        {
            "title": "36.5",
            "UK": null,
            "US": null,
            "EU": "36.5",
            "FR": null,
            "IT": null
        },
        {
            "title": "37",
            "UK": null,
            "US": null,
            "EU": "37",
            "FR": null,
            "IT": null
        },
        {
            "title": "37.5",
            "UK": null,
            "US": null,
            "EU": "37.5",
            "FR": null,
            "IT": null
        },
        {
            "title": "38",
            "UK": null,
            "US": null,
            "EU": "38",
            "FR": null,
            "IT": null
        },
        {
            "title": "38.5",
            "UK": null,
            "US": null,
            "EU": "38.5",
            "FR": null,
            "IT": null
        },
        {
            "title": "39",
            "UK": null,
            "US": null,
            "EU": "39",
            "FR": null,
            "IT": null
        },
        {
            "title": "39.5",
            "UK": null,
            "US": null,
            "EU": "39.5",
            "FR": null,
            "IT": null
        },
        {
            "title": "40",
            "UK": null,
            "US": null,
            "EU": "40",
            "FR": null,
            "IT": null
        },
        {
            "title": "40.5",
            "UK": null,
            "US": null,
            "EU": "40.5",
            "FR": null,
            "IT": null
        },
        {
            "title": "41",
            "UK": null,
            "US": null,
            "EU": "41",
            "FR": null,
            "IT": null
        },
        {
            "title": "41.5",
            "UK": null,
            "US": null,
            "EU": "41.5",
            "FR": null,
            "IT": null
        },
        {
            "title": "42",
            "UK": null,
            "US": null,
            "EU": "42",
            "FR": null,
            "IT": null
        },
        {
            "title": "42.5",
            "UK": null,
            "US": null,
            "EU": "42.5",
            "FR": null,
            "IT": null
        },
        {
            "title": "43",
            "UK": null,
            "US": null,
            "EU": "43",
            "FR": null,
            "IT": null
        },
        {
            "title": "43.5",
            "UK": null,
            "US": null,
            "EU": "43.5",
            "FR": null,
            "IT": null
        },
        {
            "title": "44",
            "UK": null,
            "US": null,
            "EU": "44",
            "FR": null,
            "IT": null
        }
    ];
    // Children's footwear. UK Child 0-13.5 and UK Junior 1-6 kept as separate ranges (UK Child 5 and UK Junior 5 are distinct). UK-first for launch.
    const kidsShoes = [
        {
            "title": "Child 0",
            "UK": "Child 0",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 0.5",
            "UK": "Child 0.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 1",
            "UK": "Child 1",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 1.5",
            "UK": "Child 1.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 2",
            "UK": "Child 2",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 2.5",
            "UK": "Child 2.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 3",
            "UK": "Child 3",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 3.5",
            "UK": "Child 3.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 4",
            "UK": "Child 4",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 4.5",
            "UK": "Child 4.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 5",
            "UK": "Child 5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 5.5",
            "UK": "Child 5.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 6",
            "UK": "Child 6",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 6.5",
            "UK": "Child 6.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 7",
            "UK": "Child 7",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 7.5",
            "UK": "Child 7.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 8",
            "UK": "Child 8",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 8.5",
            "UK": "Child 8.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 9",
            "UK": "Child 9",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 9.5",
            "UK": "Child 9.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 10",
            "UK": "Child 10",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 10.5",
            "UK": "Child 10.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 11",
            "UK": "Child 11",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 11.5",
            "UK": "Child 11.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 12",
            "UK": "Child 12",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 12.5",
            "UK": "Child 12.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 13",
            "UK": "Child 13",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Child 13.5",
            "UK": "Child 13.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Junior 1",
            "UK": "Junior 1",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Junior 1.5",
            "UK": "Junior 1.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Junior 2",
            "UK": "Junior 2",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Junior 2.5",
            "UK": "Junior 2.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Junior 3",
            "UK": "Junior 3",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Junior 3.5",
            "UK": "Junior 3.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Junior 4",
            "UK": "Junior 4",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Junior 4.5",
            "UK": "Junior 4.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Junior 5",
            "UK": "Junior 5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Junior 5.5",
            "UK": "Junior 5.5",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Junior 6",
            "UK": "Junior 6",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        }
    ];
    // Children and babies clothing. UK age-based sizes.
    const kidsClothing = [
        {
            "title": "Premature",
            "UK": "Premature",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Newborn",
            "UK": "Newborn",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "0\u20131 months",
            "UK": "0–1 months",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "0\u20133 months",
            "UK": "0–3 months",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "3\u20136 months",
            "UK": "3–6 months",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "6\u20139 months",
            "UK": "6–9 months",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "9\u201312 months",
            "UK": "9–12 months",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "12\u201318 months",
            "UK": "12–18 months",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "18\u201324 months",
            "UK": "18–24 months",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "2\u20133 years",
            "UK": "2–3 years",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "3\u20134 years",
            "UK": "3–4 years",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "4\u20135 years",
            "UK": "4–5 years",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "5\u20136 years",
            "UK": "5–6 years",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "6\u20137 years",
            "UK": "6–7 years",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "7\u20138 years",
            "UK": "7–8 years",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "8\u20139 years",
            "UK": "8–9 years",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "9\u201310 years",
            "UK": "9–10 years",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "10\u201311 years",
            "UK": "10–11 years",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "11\u201312 years",
            "UK": "11–12 years",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "12\u201313 years",
            "UK": "12–13 years",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "13\u201314 years",
            "UK": "13–14 years",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "14\u201315 years",
            "UK": "14–15 years",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "15\u201316 years",
            "UK": "15–16 years",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        }
    ];
    // Bras. UK band (28-44) and cup (AA-K) sizes, UK-first for launch. Other lingerie uses the relevant clothing or letter sizes.
    const women_BRAS_LINGERIE = [
        {
            "title": "28AA",
            "UK": "28AA",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "28A",
            "UK": "28A",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "28B",
            "UK": "28B",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "28C",
            "UK": "28C",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "28D",
            "UK": "28D",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "28DD",
            "UK": "28DD",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "28E",
            "UK": "28E",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "28F",
            "UK": "28F",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "28FF",
            "UK": "28FF",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "28G",
            "UK": "28G",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "28GG",
            "UK": "28GG",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "28H",
            "UK": "28H",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "28HH",
            "UK": "28HH",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "28J",
            "UK": "28J",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "28JJ",
            "UK": "28JJ",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "28K",
            "UK": "28K",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "30AA",
            "UK": "30AA",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "30A",
            "UK": "30A",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "30B",
            "UK": "30B",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "30C",
            "UK": "30C",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "30D",
            "UK": "30D",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "30DD",
            "UK": "30DD",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "30E",
            "UK": "30E",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "30F",
            "UK": "30F",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "30FF",
            "UK": "30FF",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "30G",
            "UK": "30G",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "30GG",
            "UK": "30GG",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "30H",
            "UK": "30H",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "30HH",
            "UK": "30HH",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "30J",
            "UK": "30J",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "30JJ",
            "UK": "30JJ",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "30K",
            "UK": "30K",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "32AA",
            "UK": "32AA",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "32A",
            "UK": "32A",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "32B",
            "UK": "32B",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "32C",
            "UK": "32C",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "32D",
            "UK": "32D",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "32DD",
            "UK": "32DD",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "32E",
            "UK": "32E",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "32F",
            "UK": "32F",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "32FF",
            "UK": "32FF",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "32G",
            "UK": "32G",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "32GG",
            "UK": "32GG",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "32H",
            "UK": "32H",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "32HH",
            "UK": "32HH",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "32J",
            "UK": "32J",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "32JJ",
            "UK": "32JJ",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "32K",
            "UK": "32K",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "34AA",
            "UK": "34AA",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "34A",
            "UK": "34A",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "34B",
            "UK": "34B",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "34C",
            "UK": "34C",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "34D",
            "UK": "34D",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "34DD",
            "UK": "34DD",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "34E",
            "UK": "34E",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "34F",
            "UK": "34F",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "34FF",
            "UK": "34FF",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "34G",
            "UK": "34G",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "34GG",
            "UK": "34GG",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "34H",
            "UK": "34H",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "34HH",
            "UK": "34HH",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "34J",
            "UK": "34J",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "34JJ",
            "UK": "34JJ",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "34K",
            "UK": "34K",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "36AA",
            "UK": "36AA",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "36A",
            "UK": "36A",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "36B",
            "UK": "36B",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "36C",
            "UK": "36C",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "36D",
            "UK": "36D",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "36DD",
            "UK": "36DD",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "36E",
            "UK": "36E",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "36F",
            "UK": "36F",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "36FF",
            "UK": "36FF",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "36G",
            "UK": "36G",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "36GG",
            "UK": "36GG",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "36H",
            "UK": "36H",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "36HH",
            "UK": "36HH",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "36J",
            "UK": "36J",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "36JJ",
            "UK": "36JJ",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "36K",
            "UK": "36K",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "38AA",
            "UK": "38AA",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "38A",
            "UK": "38A",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "38B",
            "UK": "38B",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "38C",
            "UK": "38C",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "38D",
            "UK": "38D",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "38DD",
            "UK": "38DD",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "38E",
            "UK": "38E",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "38F",
            "UK": "38F",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "38FF",
            "UK": "38FF",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "38G",
            "UK": "38G",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "38GG",
            "UK": "38GG",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "38H",
            "UK": "38H",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "38HH",
            "UK": "38HH",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "38J",
            "UK": "38J",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "38JJ",
            "UK": "38JJ",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "38K",
            "UK": "38K",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "40AA",
            "UK": "40AA",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "40A",
            "UK": "40A",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "40B",
            "UK": "40B",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "40C",
            "UK": "40C",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "40D",
            "UK": "40D",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "40DD",
            "UK": "40DD",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "40E",
            "UK": "40E",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "40F",
            "UK": "40F",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "40FF",
            "UK": "40FF",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "40G",
            "UK": "40G",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "40GG",
            "UK": "40GG",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "40H",
            "UK": "40H",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "40HH",
            "UK": "40HH",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "40J",
            "UK": "40J",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "40JJ",
            "UK": "40JJ",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "40K",
            "UK": "40K",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "42AA",
            "UK": "42AA",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "42A",
            "UK": "42A",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "42B",
            "UK": "42B",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "42C",
            "UK": "42C",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "42D",
            "UK": "42D",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "42DD",
            "UK": "42DD",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "42E",
            "UK": "42E",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "42F",
            "UK": "42F",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "42FF",
            "UK": "42FF",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "42G",
            "UK": "42G",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "42GG",
            "UK": "42GG",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "42H",
            "UK": "42H",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "42HH",
            "UK": "42HH",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "42J",
            "UK": "42J",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "42JJ",
            "UK": "42JJ",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "42K",
            "UK": "42K",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "44AA",
            "UK": "44AA",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "44A",
            "UK": "44A",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "44B",
            "UK": "44B",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "44C",
            "UK": "44C",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "44D",
            "UK": "44D",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "44DD",
            "UK": "44DD",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "44E",
            "UK": "44E",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "44F",
            "UK": "44F",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "44FF",
            "UK": "44FF",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "44G",
            "UK": "44G",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "44GG",
            "UK": "44GG",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "44H",
            "UK": "44H",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "44HH",
            "UK": "44HH",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "44J",
            "UK": "44J",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "44JJ",
            "UK": "44JJ",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "44K",
            "UK": "44K",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        }
    ];
    // Hats. Letter sizes with US hat size and head circumference (cm), plus One Size and Adjustable.
    const hats = [
        {
            "title": "XS",
            "UK": "XS",
            "US": "6 5/8 - 6 3/4",
            "EU": "53-54",
            "FR": "53-54",
            "IT": "53-54"
        },
        {
            "title": "S",
            "UK": "S",
            "US": "6 7/8 - 7",
            "EU": "55-56",
            "FR": "55-56",
            "IT": "55-56"
        },
        {
            "title": "M",
            "UK": "M",
            "US": "7 1/8 - 7 1/4",
            "EU": "57-58",
            "FR": "57-58",
            "IT": "57-58"
        },
        {
            "title": "L",
            "UK": "L",
            "US": "7 3/8 - 7 1/2",
            "EU": "59-60",
            "FR": "59-60",
            "IT": "59-60"
        },
        {
            "title": "XL",
            "UK": "XL",
            "US": "7 5/8 - 7 3/4",
            "EU": "61-62",
            "FR": "61-62",
            "IT": "61-62"
        },
        {
            "title": "One Size",
            "UK": "One Size",
            "US": "One Size",
            "EU": "One Size",
            "FR": "One Size",
            "IT": "One Size"
        },
        {
            "title": "Adjustable",
            "UK": "Adjustable",
            "US": "Adjustable",
            "EU": "Adjustable",
            "FR": "Adjustable",
            "IT": "Adjustable"
        }
    ];
    // Gloves. Letter sizes.
    const gloves = [
        {
            "title": "XS",
            "UK": "XS",
            "US": "XS",
            "EU": "XS",
            "FR": "XS",
            "IT": "XS"
        },
        {
            "title": "S",
            "UK": "S",
            "US": "S",
            "EU": "S",
            "FR": "S",
            "IT": "S"
        },
        {
            "title": "M",
            "UK": "M",
            "US": "M",
            "EU": "M",
            "FR": "M",
            "IT": "M"
        },
        {
            "title": "L",
            "UK": "L",
            "US": "L",
            "EU": "L",
            "FR": "L",
            "IT": "L"
        },
        {
            "title": "XL",
            "UK": "XL",
            "US": "XL",
            "EU": "XL",
            "FR": "XL",
            "IT": "XL"
        }
    ];
    // Belts. Letter sizes with waist ranges (cm), and belt length 24-48 in (1 in steps) with cm equivalents.
    const belts = [
        {
            "title": "XS",
            "UK": "XS",
            "US": "XS",
            "EU": "60-70 cm",
            "FR": "60-70 cm",
            "IT": "60-70 cm"
        },
        {
            "title": "S",
            "UK": "S",
            "US": "S",
            "EU": "70-80 cm",
            "FR": "70-80 cm",
            "IT": "70-80 cm"
        },
        {
            "title": "M",
            "UK": "M",
            "US": "M",
            "EU": "80-90 cm",
            "FR": "80-90 cm",
            "IT": "80-90 cm"
        },
        {
            "title": "L",
            "UK": "L",
            "US": "L",
            "EU": "90-100 cm",
            "FR": "90-100 cm",
            "IT": "90-100 cm"
        },
        {
            "title": "XL",
            "UK": "XL",
            "US": "XL",
            "EU": "100-110 cm",
            "FR": "100-110 cm",
            "IT": "100-110 cm"
        },
        {
            "title": "24 in",
            "UK": "24 in",
            "US": "24 in",
            "EU": "60 cm",
            "FR": "60 cm",
            "IT": "60 cm"
        },
        {
            "title": "25 in",
            "UK": "25 in",
            "US": "25 in",
            "EU": "63.5 cm",
            "FR": "63.5 cm",
            "IT": "63.5 cm"
        },
        {
            "title": "26 in",
            "UK": "26 in",
            "US": "26 in",
            "EU": "66 cm",
            "FR": "66 cm",
            "IT": "66 cm"
        },
        {
            "title": "27 in",
            "UK": "27 in",
            "US": "27 in",
            "EU": "68.5 cm",
            "FR": "68.5 cm",
            "IT": "68.5 cm"
        },
        {
            "title": "28 in",
            "UK": "28 in",
            "US": "28 in",
            "EU": "71 cm",
            "FR": "71 cm",
            "IT": "71 cm"
        },
        {
            "title": "29 in",
            "UK": "29 in",
            "US": "29 in",
            "EU": "74 cm",
            "FR": "74 cm",
            "IT": "74 cm"
        },
        {
            "title": "30 in",
            "UK": "30 in",
            "US": "30 in",
            "EU": "76 cm",
            "FR": "76 cm",
            "IT": "76 cm"
        },
        {
            "title": "31 in",
            "UK": "31 in",
            "US": "31 in",
            "EU": "79 cm",
            "FR": "79 cm",
            "IT": "79 cm"
        },
        {
            "title": "32 in",
            "UK": "32 in",
            "US": "32 in",
            "EU": "81 cm",
            "FR": "81 cm",
            "IT": "81 cm"
        },
        {
            "title": "33 in",
            "UK": "33 in",
            "US": "33 in",
            "EU": "84 cm",
            "FR": "84 cm",
            "IT": "84 cm"
        },
        {
            "title": "34 in",
            "UK": "34 in",
            "US": "34 in",
            "EU": "86 cm",
            "FR": "86 cm",
            "IT": "86 cm"
        },
        {
            "title": "35 in",
            "UK": "35 in",
            "US": "35 in",
            "EU": "89 cm",
            "FR": "89 cm",
            "IT": "89 cm"
        },
        {
            "title": "36 in",
            "UK": "36 in",
            "US": "36 in",
            "EU": "91 cm",
            "FR": "91 cm",
            "IT": "91 cm"
        },
        {
            "title": "37 in",
            "UK": "37 in",
            "US": "37 in",
            "EU": "94 cm",
            "FR": "94 cm",
            "IT": "94 cm"
        },
        {
            "title": "38 in",
            "UK": "38 in",
            "US": "38 in",
            "EU": "97 cm",
            "FR": "97 cm",
            "IT": "97 cm"
        },
        {
            "title": "39 in",
            "UK": "39 in",
            "US": "39 in",
            "EU": "99 cm",
            "FR": "99 cm",
            "IT": "99 cm"
        },
        {
            "title": "40 in",
            "UK": "40 in",
            "US": "40 in",
            "EU": "102 cm",
            "FR": "102 cm",
            "IT": "102 cm"
        },
        {
            "title": "41 in",
            "UK": "41 in",
            "US": "41 in",
            "EU": "104 cm",
            "FR": "104 cm",
            "IT": "104 cm"
        },
        {
            "title": "42 in",
            "UK": "42 in",
            "US": "42 in",
            "EU": "107 cm",
            "FR": "107 cm",
            "IT": "107 cm"
        },
        {
            "title": "43 in",
            "UK": "43 in",
            "US": "43 in",
            "EU": "109 cm",
            "FR": "109 cm",
            "IT": "109 cm"
        },
        {
            "title": "44 in",
            "UK": "44 in",
            "US": "44 in",
            "EU": "112 cm",
            "FR": "112 cm",
            "IT": "112 cm"
        },
        {
            "title": "45 in",
            "UK": "45 in",
            "US": "45 in",
            "EU": "114 cm",
            "FR": "114 cm",
            "IT": "114 cm"
        },
        {
            "title": "46 in",
            "UK": "46 in",
            "US": "46 in",
            "EU": "117 cm",
            "FR": "117 cm",
            "IT": "117 cm"
        },
        {
            "title": "47 in",
            "UK": "47 in",
            "US": "47 in",
            "EU": "119 cm",
            "FR": "119 cm",
            "IT": "119 cm"
        },
        {
            "title": "48 in",
            "UK": "48 in",
            "US": "48 in",
            "EU": "122 cm",
            "FR": "122 cm",
            "IT": "122 cm"
        }
    ];
    // Rings. UK A-Z including half sizes, UK-first for launch.
    const rings = [
        {
            "title": "A",
            "UK": "A",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "A\u00bd",
            "UK": "A½",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "B",
            "UK": "B",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "B\u00bd",
            "UK": "B½",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "C",
            "UK": "C",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "C\u00bd",
            "UK": "C½",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "D",
            "UK": "D",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "D\u00bd",
            "UK": "D½",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "E",
            "UK": "E",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "E\u00bd",
            "UK": "E½",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "F",
            "UK": "F",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "F\u00bd",
            "UK": "F½",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "G",
            "UK": "G",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "G\u00bd",
            "UK": "G½",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "H",
            "UK": "H",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "H\u00bd",
            "UK": "H½",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "I",
            "UK": "I",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "I\u00bd",
            "UK": "I½",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "J",
            "UK": "J",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "J\u00bd",
            "UK": "J½",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "K",
            "UK": "K",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "K\u00bd",
            "UK": "K½",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "L",
            "UK": "L",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "L\u00bd",
            "UK": "L½",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "M",
            "UK": "M",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "M\u00bd",
            "UK": "M½",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "N",
            "UK": "N",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "N\u00bd",
            "UK": "N½",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "O",
            "UK": "O",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "O\u00bd",
            "UK": "O½",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "P",
            "UK": "P",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "P\u00bd",
            "UK": "P½",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Q",
            "UK": "Q",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Q\u00bd",
            "UK": "Q½",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "R",
            "UK": "R",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "R\u00bd",
            "UK": "R½",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "S",
            "UK": "S",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "S\u00bd",
            "UK": "S½",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "T",
            "UK": "T",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "T\u00bd",
            "UK": "T½",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "U",
            "UK": "U",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "U\u00bd",
            "UK": "U½",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "V",
            "UK": "V",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "V\u00bd",
            "UK": "V½",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W",
            "UK": "W",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "W\u00bd",
            "UK": "W½",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "X",
            "UK": "X",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "X\u00bd",
            "UK": "X½",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Y",
            "UK": "Y",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Y\u00bd",
            "UK": "Y½",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        },
        {
            "title": "Z",
            "UK": "Z",
            "US": null,
            "EU": null,
            "FR": null,
            "IT": null
        }
    ];
    // Items without fit sizing (bags, jewellery, watches, sunglasses, accessories).
    const oneSize = [
        {
            "title": "One Size",
            "UK": "One Size",
            "US": "One Size",
            "EU": "One Size",
            "FR": "One Size",
            "IT": "One Size"
        },
        {
            "title": "Not applicable",
            "UK": "Not applicable",
            "US": "Not applicable",
            "EU": "Not applicable",
            "FR": "Not applicable",
            "IT": "Not applicable"
        }
    ];

    // ========================================================

    // await prisma.letterSizeGroup.create({
    //     data: {
    //         groupName: "Letter Size",
    //         sizes: {
    //             createMany: {
    //                 data: letterSizes
    //             }
    //         }
    //     }
    // })

    // const groups: { groupName: string; data: Prisma.SizeCreateManySizeGroupInput[] }[] = [
    //     { groupName: "Womens Clothing", data: womensClothing },
    //     { groupName: "Mens Tailoring", data: mensTaloring },
    //     { groupName: "Mens Shirts", data: mansFormalShirt },
    //     { groupName: "Mens Pants", data: menPants },
    //     { groupName: "Womens Pants", data: womenPents },
    //     { groupName: "Mens Shoes", data: menShoes },
    //     { groupName: "Womens Shoes", data: womenShoes },
    //     { groupName: "Kids Shoes", data: kidsShoes },
    //     { groupName: "Kids Clothing", data: kidsClothing },
    //     { groupName: "Womens Bras & Lingerie", data: women_BRAS_LINGERIE },
    //     { groupName: "Hats", data: hats },
    //     { groupName: "Gloves", data: gloves },
    //     { groupName: "Belts", data: belts },
    //     { groupName: "Rings", data: rings },
    //     { groupName: "One Size", data: oneSize },
    // ]

    // for (const { groupName, data } of groups) {
    //     await prisma.sizeGroup.create({
    //         data: { groupName, sizes: { createMany: { data } } }
    //     })
    // }

    //create new tailoring sizes
    await prisma.sizeGroup.create({
        data: { groupName : "Mens Tailoring", sizes: { createMany: { data: mensTaloring } } }
    })

    console.log("Sizescreated");
}