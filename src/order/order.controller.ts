import { Request, Response } from "express";
import { User } from "../auth/auth.user.model";
import { Order } from "./models/order.model";
import { FoodItem } from "../food/foodItem.model";
import { OrderItem } from "./models/orderItem.model";
import sequelize from "../config/db";
import { validationResult } from "express-validator";
import { CartItem } from "../cart/cartItem.model";

// interface BodyItem {
//   foodId: string;
//   quantity: number;
// }

export const orderItem = async (req: Request, res: Response) => {
  const user = req.user as User;
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const transaction = await sequelize.transaction();

  try {
    const { items, deliveryAddress, paymentMethod } = req.body;
    const cartItems = await CartItem.findAll({ where: { userId: user.id } });
    if (cartItems.length === 0) {
      await transaction.rollback();
      return res.status(400).json({ message: "Cart is empty" });
    }

    cartItems.map((cartItem) => {
      items.push({ foodId: cartItem.foodId, quantity: cartItem.quantity });
    });

    let totalAmount = 0;

    for (const item of items) {
      const food = await FoodItem.findByPk(item.foodId);
      if (!food) {
        await transaction.rollback();
        return res.status(404).json({ message: "Food item not found" });
      }
      totalAmount += Number(food.price) * item.quantity;
    }

    const order = await Order.create(
      {
        userId: user.id,
        totalPrice: totalAmount,
        status: "pending",
        deliveryAddress,
        paymentMethod,
      },
      { transaction },
    );

    for (const item of items) {
      const food = await FoodItem.findByPk(item.foodId);
      await OrderItem.create(
        {
          orderId: order.id,
          foodId: food!.id,
          quantity: item.quantity,
          priceAtPurchase: food!.price,
        },
        { transaction },
      );
    }

    await transaction.commit();

    return res
      .status(201)
      .json({ message: "Order placed successfully", order });
  } catch (error) {
    await transaction.rollback();
    return res.status(500).json({ message: "Order creation failed", error });
  }
};

export const getOrderById = async (req: Request, res: Response) => {
  const orderId = Array.isArray(req.params.id)
    ? req.params.id[0]
    : req.params.id;
  const order = await Order.findByPk(orderId);
  if (!order) return res.status(404).json({ message: "Order not found" });

  res.status(200).json({ order });
};
