import { Router } from "express";
import { orderItem, getOrderById } from "./order.controller";
import { asyncHanler } from "../middlewares/asyncHandler";
import { isCustomer } from "../middlewares/roleAuthenticator";
import passport from "passport";
import { configurePassport } from "../config/passport";
import { orderFoodValidationSchema } from "./order.validation.schema";
import { get } from "node:http";
configurePassport(passport);

const router = Router();

router.post(
  "/order",
  passport.authenticate("jwt", { session: false }),
  isCustomer,
  orderFoodValidationSchema,
  asyncHanler(orderItem),
);
router.get(
  "/order/:id",
  passport.authenticate("jwt", { session: false }),
  isCustomer,
  asyncHanler(getOrderById),
);

export default router;
