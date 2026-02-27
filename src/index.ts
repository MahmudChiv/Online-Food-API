import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import authRoutes from "./auth/auth.route";
import cartRoutes from "./cart/cart.route";
import foodRoutes from "./food/food.route";
import orderRoutes from "./order/order.route";
import sequelize from "./config/db";
import { configDotenv } from "dotenv";
configDotenv();

import cookieParser from "cookie-parser";

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(cookieParser());
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api", cartRoutes);
app.use("/api/food", foodRoutes);
app.use("/api", orderRoutes);

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({});
    console.log("Database connected successfully");
  } catch (error) {
    console.log("Unable to connect to the database:", error);
  }
};
connectDB();
io.on("connection", (socket) => {
  console.log("User connected");

  socket.on("message", (data) => {
    console.log(data);
  });

  socket.emit("welcome", "Hello from server");
});

server.listen(process.env.PORT || 4000, () => {
  console.log(`Server running on http://localhost:${process.env.PORT || 4000}`);
});
