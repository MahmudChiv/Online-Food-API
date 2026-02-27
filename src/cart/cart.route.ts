import { Router } from "express";
import { asyncHanler } from "../middlewares/asyncHandler";
import {
  addToCart,
  getCartItems,
  clearCart,
  removeCartItem,
} from "./cart.controller";
import { addToCartValidationSchema } from "./cart.validation.schema";
import passport from "passport";
import { configurePassport } from "../config/passport";
configurePassport(passport);

const router = Router();

router
  .route("/cart")
  .post(
    passport.authenticate("jwt", { session: false }),
    addToCartValidationSchema,
    asyncHanler(addToCart),
  )
  .get(
    passport.authenticate("jwt", { session: false }),
    asyncHanler(getCartItems),
  )
  .delete(
    passport.authenticate("jwt", { session: false }),
    asyncHanler(clearCart),
  );

router.delete(
  "/cart/:id",
  passport.authenticate("jwt", { session: false }),
  asyncHanler(removeCartItem),
);

export default router;
