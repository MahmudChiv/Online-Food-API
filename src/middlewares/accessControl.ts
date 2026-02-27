import { Request, Response, NextFunction } from "express";

const authorize =
  (roles: string[]) => (req: Request, res: Response, next: NextFunction) => {
    const user = req.user as { role: string };
    if (!user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    if (!roles.includes(user.role)) {
      return res.status(403).json({ error: "Forbidden" });
    }
    next();
  };
