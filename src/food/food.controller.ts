import { Request, Response } from "express";
import { FoodItem } from "./foodItem.model";
import { validationResult } from "express-validator";

export const getFoodList = async (req: Request, res: Response) => {
  const foodList = await FoodItem.findAll();
  res.status(200).json(foodList);
};

export const addFoodItem = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, description, price, category, quantity, is_available } =
    req.body;

  const newFoodItem = await FoodItem.create({
    name,
    description,
    price,
    category,
    quantity,
    is_available,
  });

  res.status(201).json(newFoodItem);
};
