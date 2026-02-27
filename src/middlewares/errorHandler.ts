import express, { Request, Response, NextFunction } from "express";
const app = express();

export class AppError extends Error {
  statusCode: Number;
  constructor(message: string, statusCode: Number) {
    super(message);
    this.statusCode = statusCode;
  }
}

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err);
  res.status(err.statusCode || 500).json({
    message: err.message || "Internal Server Error",
  });
});
