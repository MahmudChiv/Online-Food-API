import { Router } from "express";
import { addFoodItem, getFoodList } from "./food.controller";
import { addFoodValidationSchema } from "./food.validation.schema";
import { asyncHanler } from "../middlewares/asyncHandler";
import passport from "passport";
import { configurePassport } from "../config/passport";
import { isAdmin } from "../middlewares/roleAuthenticator";
configurePassport(passport);

const router = Router();

router
  .route("/")
  .get(asyncHanler(getFoodList))
  .post(
    addFoodValidationSchema,
    passport.authenticate("jwt", { session: false }),
    isAdmin,
    asyncHanler(addFoodItem),
  );

export default router;
