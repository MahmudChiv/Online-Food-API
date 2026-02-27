import { Router } from "express";
import { login, signup, verifyEmail } from "./auth.controller";
import {
  signupValidation,
  loginValidation,
  verifyEmailValidation,
} from "./auth.validation.schema";
import { asyncHanler } from "../middlewares/asyncHandler";
import passport from "passport";
import { configurePassport } from "../config/passport";
configurePassport(passport);

const router = Router();

router.post("/signup", signupValidation, asyncHanler(signup));
router.post(
  "/verifyEmail",
  verifyEmailValidation,
  passport.authenticate("jwt", { session: false }),
  asyncHanler(verifyEmail),
);
router.post("/login", loginValidation, asyncHanler(login));

export default router;
