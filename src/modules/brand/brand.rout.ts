import { Router } from "express";

import { brandController } from "./brand.controller";
import { rateLimiter } from "../../middleware/RateLimiter";
import auth, { PublicAuth } from "../../middleware/auth";
import { Role } from "../../../generated/prisma/enums";

const router = Router();
// public; an admin token may add ?includeCustom=true to also list seller-created brands
router.get("/", PublicAuth(), brandController.allBrands);

router.post("/", rateLimiter(), auth(Role.ADMIN), brandController.addNewBrand);

router.post("/assign",  rateLimiter({max : 10}), auth(Role.ADMIN), brandController.assignBrandToCategory);

router.delete("/remove-assign",  rateLimiter({ max: 10 }), auth(Role.ADMIN), brandController.rmvBrandFromCategory);

router.delete("/:brandId",  rateLimiter({max: 10}), auth(Role.ADMIN), brandController.dleBrand);

export const brandRouter = router;