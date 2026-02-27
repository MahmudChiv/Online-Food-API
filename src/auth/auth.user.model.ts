import {
  Table,
  Model,
  PrimaryKey,
  Column,
  DataType,
  HasMany,
} from "sequelize-typescript";
import { CartItem } from "../cart/cartItem.model";
import { Order } from "../order/models/order.model";
import { Rating } from "../models/rating.model";

@Table
export class User extends Model {
  @PrimaryKey
  @Column({ type: DataType.UUID, defaultValue: DataType.UUIDV4 })
  id!: string;
  @Column
  fullName!: string;
  @Column
  username!: string;
  @Column
  email!: string;
  @Column
  phone!: string;
  @Column
  password!: string;
  @Column
  role!: string;
  @Column
  otp!: string;
  @Column
  otpExpires!: Date;
  @Column
  refreshToken!: string;

  @HasMany(() => CartItem)
  cartItems!: CartItem[];

  @HasMany(() => Order)
  orders!: Order[];

  @HasMany(() => Rating)
  ratings!: Rating[];
}
