import {
  Table,
  Model,
  PrimaryKey,
  Column,
  DataType,
  HasMany,
} from "sequelize-typescript";
import { CartItem } from "../cart/cartItem.model";
import { Rating } from "../models/rating.model";
import { OrderItem } from "../order/models/orderItem.model";

@Table
export class FoodItem extends Model {
  @PrimaryKey
  @Column({ type: DataType.UUID, defaultValue: DataType.UUIDV4 })
  id!: string;

  @Column
  name!: string;

  @Column
  description!: string;

  @Column({ type: DataType.DECIMAL(10, 2) })
  price!: number;

  @Column
  category!: string;

  @Column
  quantity!: number;

  @Column
  is_available!: boolean;

  @HasMany(() => CartItem)
  cartItems!: CartItem[];

  @HasMany(() => OrderItem)
  orderItems!: OrderItem[];

  @HasMany(() => Rating)
  ratings!: Rating[];
}
