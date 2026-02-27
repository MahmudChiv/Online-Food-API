import { body } from "express-validator";

export const addToCartValidationSchema = [
  body("userId").trim().notEmpty().withMessage("User ID is required"),
  body("foodId").trim().notEmpty().withMessage("Food ID is required"),
  body("quantity").isInt({ gt: 0 }).withMessage("Quantity of product required"),
];
