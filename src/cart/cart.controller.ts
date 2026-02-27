import { Request, Response } from "express";
import { CartItem } from "./cartItem.model";
import { User } from "../auth/auth.user.model";
import { validationResult } from "express-validator";

export const addToCart = async (req: Request, res: Response) => {
  const user = req.user as User;
  if (!user)
    return res.status(401).json({ message: "Login before adding to cart" });

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { userId, foodId, quantity } = req.body;
  const cartItem = await CartItem.create({ userId, foodId, quantity });
  return res.status(201).json({ message: "Item added to cart", cartItem });
};

export const getCartItems = async (req: Request, res: Response) => {
  const user = req.user as User;
  if (!user)
    return res.status(401).json({ message: "Login before viewing cart" });

  const cartItems = await CartItem.findAll({ where: { userId: user.id } });
  return res.status(200).json({ cartItems });
};

export const clearCart = async (req: Request, res: Response) => {
  const user = req.user as User;
  if (!user)
    return res.status(401).json({ message: "Login before clearing cart" });

  await CartItem.destroy({ where: { userId: user.id } });
  return res.status(200).json({ message: "Cart cleared" });
};

export const removeCartItem = async (req: Request, res: Response) => {
  const user = req.user as User;
  if (!user)
    return res.status(401).json({ message: "Login before removing cart item" });

  const { id } = req.params;
  const cartItem = await CartItem.findOne({ where: { id, userId: user.id } });
  if (!cartItem) {
    return res.status(404).json({ message: "Cart item not found" });
  }

  await cartItem.destroy();
  return res.status(200).json({ message: "Cart item removed" });
};
