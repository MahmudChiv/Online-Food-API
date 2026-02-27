//db.ts
import { Sequelize } from "sequelize-typescript";
import { User } from "../auth/auth.user.model";
import { FoodItem } from "../food/foodItem.model";
import { Order } from "../order/models/order.model";
import { OrderItem } from "../order/models/orderItem.model";
import { CartItem } from "../cart/cartItem.model";
import { Rating } from "../models/rating.model";
import dotenv from "dotenv";
dotenv.config();

const sequelize = new Sequelize({
  database: process.env.DB_NAME,
  dialect: "postgres",
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  host: process.env.DB_HOST,
  logging: false,
  models: [User, FoodItem, Order, OrderItem, CartItem, Rating],
});

export default sequelize;
