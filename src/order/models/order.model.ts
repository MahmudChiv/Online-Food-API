import {
  Table,
  Model,
  PrimaryKey,
  Column,
  DataType,
  ForeignKey,
  BelongsTo,
  HasMany,
} from "sequelize-typescript";
import { User } from "../../auth/auth.user.model";
import { FoodItem } from "../../food/foodItem.model";
import { OrderItem } from "./orderItem.model";

@Table
export class Order extends Model {
  @PrimaryKey
  @Column({ type: DataType.UUID, defaultValue: DataType.UUIDV4 })
  id!: string;

  @ForeignKey(() => User)
  @Column({ type: DataType.UUID })
  userId!: string;

  @Column({ type: DataType.DECIMAL(10, 2) })
  totalPrice!: number;

  @Column
  status!: string;

  @Column
  deliveryAddress!: string;

  @Column
  paymentMethod!: string;

  @BelongsTo(() => User)
  user!: User;

  @HasMany(() => OrderItem)
  orderItems!: OrderItem[];
}
