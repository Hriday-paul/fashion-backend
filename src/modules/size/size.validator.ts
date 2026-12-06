import { body, param, query } from "express-validator";

const FORMAT_KEYS = ["UK", "US", "EU", "FR", "IT"] as const;
const MIN_ONE_FORMAT = "At least one size format (UK, US, EU, FR, IT) is required";

const hasAnyFormat = (value: unknown) =>
    typeof value === "object" && value !== null &&
    FORMAT_KEYS.some((key) => {
        const format = (value as Record<string, unknown>)[key];
        return typeof format === "string" && format.trim() !== "";
    });

// every format is optional, but a size needs at least one of them
const formatRules = (prefix = "") => FORMAT_KEYS.map((key) =>
    body(`${prefix}${key}`).optional({ values: "null" }).isString().withMessage(`${key} size must be a string`).trim()
);

const groupName = body("groupName").trim().not().isEmpty().withMessage("groupName is required");
const allowedCustomSize = body("allowedCustomSize").optional().isBoolean().withMessage("allowedCustomSize must be a boolean").toBoolean();

export const createSizeGroupValidator = [
    groupName,
    allowedCustomSize,
    body("sizes").isArray({ min: 1 }).withMessage("sizes must be an array and cannot be empty"),
    body("sizes.*").custom(hasAnyFormat).withMessage(MIN_ONE_FORMAT),
    ...formatRules("sizes.*."),
];

export const groupNameValidator = [groupName];

export const updateSizeGroupValidator = [
    param("id").isUUID().withMessage("id must be a valid UUID"),
    body("groupName").optional().trim().not().isEmpty().withMessage("groupName cannot be empty"),
    allowedCustomSize,
    body().custom((value) => value?.groupName !== undefined || value?.allowedCustomSize !== undefined)
        .withMessage("groupName or allowedCustomSize is required"),
];

export const addSizeValidator = [
    param("id").isUUID().withMessage("id must be a valid UUID"),
    body().custom(hasAnyFormat).withMessage(MIN_ONE_FORMAT),
    ...formatRules(),
];

export const createLetterGroupValidator = [
    groupName,
    body("sizes").isArray({ min: 1 }).withMessage("sizes must be an array and cannot be empty"),
    body("sizes.*.value").trim().not().isEmpty().withMessage("size value is required"),
];

export const addLetterSizeValidator = [
    body("value").trim().not().isEmpty().withMessage("size value is required"),
];

// letter sizes send `value`, other sizes send the formats; the service enforces which one (and at least one format)
export const updateSizeValidator = [
    param("sizeId").isUUID().withMessage("sizeId must be a valid UUID"),
    body("value").optional().trim().not().isEmpty().withMessage("size value is required"),
    ...formatRules(),
];

export const assignToCategoryValidator = [
    body("categoryId").trim().isUUID().withMessage("categoryId must be a valid UUID"),
    body("sizeGroupId").optional().trim().isUUID().withMessage("sizeGroupId must be a valid UUID"),
    body("letterSizeGroupId").optional().trim().isUUID().withMessage("letterSizeGroupId must be a valid UUID"),
];

export const removeFromCategoryValidator = [
    param("categoryId").isUUID().withMessage("categoryId must be a valid UUID"),
    query("type").isIn(["size", "letter"]).withMessage("type must be size or letter"),
];
