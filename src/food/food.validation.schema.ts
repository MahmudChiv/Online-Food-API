import { body } from "express-validator";
import { User } from "../auth/auth.user.model";

export const addFoodValidationSchema = [
  body("name").trim().notEmpty().withMessage("Enter the name of the food item"),
  body("description").trim().notEmpty().withMessage("Description is required"),
  body("price")
    .isDecimal({ decimal_digits: "0,2", force_decimal: true })
    .withMessage("Price must be a decimal number with up to 2 decimal places"),
  body("category").trim().notEmpty().withMessage("Category is required"),
  body("quantity")
    .isInt({ min: 0 })
    .withMessage("Quantity must be a non-negative integer"),
  body("is_available")
    .isIn([true, false])
    .withMessage("is_available must be either 'true' or 'false'"),
];
