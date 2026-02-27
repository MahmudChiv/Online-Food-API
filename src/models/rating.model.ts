import {
  Table,
  Model,
  PrimaryKey,
  Column,
  DataType,
  ForeignKey,
  BelongsTo,
} from "sequelize-typescript";
import { User } from "../auth/auth.user.model";
import { FoodItem } from "../food/foodItem.model";

@Table
export class Rating extends Model {
  @PrimaryKey
  @Column({ type: DataType.UUID, defaultValue: DataType.UUIDV4 })
  id!: string;

  @ForeignKey(() => User)
  @Column({ type: DataType.UUID })
  userId!: string;

  @ForeignKey(() => FoodItem)
  @Column({ type: DataType.UUID })
  foodId!: string;

  @Column
  rating!: number;

  @Column
  comment!: string;

  @BelongsTo(() => FoodItem)
  food!: FoodItem;

  @BelongsTo(() => User)
  user!: User;
}
