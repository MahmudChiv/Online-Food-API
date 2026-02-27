import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();


export const signAccessToken = (userId: string, role: string) =>
  jwt.sign({ sub: userId, role }, process.env.SECRET_KEY!, {
    expiresIn: "15m",
  });

export const signRefreshToken = (userId: string, role: string) =>
  jwt.sign({ sub: userId, role }, process.env.REFRESH_KEY!, {
    expiresIn: "7d",
  });
