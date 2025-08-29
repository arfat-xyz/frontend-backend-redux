import { Model, Types } from "mongoose";

export enum Role {
  SUPER_ADMIN = "SUPER_ADMIN",
  ADMIN = "ADMIN",
  USER = "USER",
  GUIDE = "GUIDE",
}

export interface IUser {
  _id?: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  phone?: string;
  picture?: string;
  address?: string;
  isDeleted?: string;
  isVerified?: boolean;
  role: Role;
  createdAt?: Date;
}
export interface IUserMethods {
  matchPassword(enteredPassword: string): Promise<boolean>;
}
// Define the model type to include instance methods
export type IUserModel = Model<IUser, {}, IUserMethods>;
