import {
  Table,
  Model,
  PrimaryKey,
  Column,
  DataType,
  ForeignKey,
  BelongsTo,
} from "sequelize-typescript";
import { User } from "../../auth/auth.user.model";
import { FoodItem } from "../../food/foodItem.model";
import { Order } from "./order.model";

@Table
export class OrderItem extends Model {
  @PrimaryKey
  @Column({ type: DataType.UUID, defaultValue: DataType.UUIDV4 })
  id!: string;

  @ForeignKey(() => Order)
  @Column({ type: DataType.UUID })
  orderId!: string;

  @ForeignKey(() => FoodItem)
  @Column({ type: DataType.UUID })
  foodId!: string[];

  @Column
  quantity!: number;

  @Column({ type: DataType.DECIMAL(10, 2) })
  priceAtPurchase!: number;

  @BelongsTo(() => Order)
  order!: Order;

  @BelongsTo(() => FoodItem)
  food!: FoodItem;
}
