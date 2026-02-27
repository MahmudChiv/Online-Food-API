import { body } from "express-validator";
import { User } from "./auth.user.model";

// Validation middleware array

export const signupValidation = [
  body("fullName")
    .trim()
    .notEmpty()
    .withMessage("Full name is required")
    .isString()
    .withMessage("Full name must be a string"),
  body("username")
    .trim()
    .notEmpty()
    .withMessage("Username is required")
    .custom(async (value) => {
      const existingUser = await User.findOne({ where: { username: value } });
      if (existingUser) {
        throw new Error("Username already in use, choose another one");
      }
    })
    .isLength({ min: 3 })
    .withMessage("Username must be at least 3 characters long"),
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format")
    .custom(async (value) => {
      const existingUser = await User.findOne({ where: { email: value } });
      if (existingUser) {
        throw new Error("An existing user already use this email address");
      }
    }),
  body("phone")
    .trim()
    .notEmpty()
    .withMessage("Phone number is required")
    .matches(/^\d{11}$/)
    .withMessage("Phone number must be 11 digits")
    .custom(async (value) => {
      const existingUser = await User.findOne({ where: { phone: value } });
      if (existingUser) {
        throw new Error("An existing user already use this phone number");
      }
    }),
  body("password")
    .trim()
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),
  body("confirmPassword")
    .trim()
    .notEmpty()
    .withMessage("Confirm password is required")
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error("Passwords do not match");
      }
      return true;
    }),
  body("role")
    .isIn(["super", "customer", "admin"])
    .withMessage("Role must be either 'customer' or 'admin'"),
];

export const loginValidation = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Enter your email")
    .isEmail()
    .withMessage("Invalid email format"),
  body("password").trim().notEmpty().withMessage("Your Password is required"),
  body("role")
    .isIn(["customer", "admin"])
    .withMessage("Role must be either 'customer' or 'admin'")
    .custom(async (value) => {
      const existingUser = await User.findOne({ where: { role: value } });
      if (!existingUser) {
        throw new Error(`No user found with role: ${value}`);
      }
    }),
];

export const verifyEmailValidation = [
  body("otp").trim().notEmpty().withMessage("OTP is required"),
];
