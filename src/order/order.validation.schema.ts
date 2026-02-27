import { body } from "express-validator";
import { User } from "../auth/auth.user.model";

export const orderFoodValidationSchema = [
  body("userId").trim().notEmpty().withMessage("User ID is required"),
  body("items").isArray({ min: 1 }).withMessage("Order items required"),
  body("deliveryAddress").trim().notEmpty().withMessage("Delivery address required"),
  body("paymentMethod").trim().notEmpty().withMessage("Payment method required"),
];
