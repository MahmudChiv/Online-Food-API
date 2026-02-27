import { Request, Response, NextFunction } from "express";
import { User } from "../auth/auth.user.model";

export const isAdmin = (req: Request, res: Response, next: NextFunction) => {
  const user = req.user as User;
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  if (user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admins only." });
  }

  next();
};

export const isCustomer = (req: Request, res: Response, next: NextFunction) => {
  const user = req.user as User;
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  if (user.role !== "customer") {
    return res.status(403).json({ message: "Access denied. Customers only." });
  }

  next();
};
