import { Model, Types } from "mongoose";

export enum Role {
  SUPER_ADMIN = "SUPER_ADMIN",
  ADMIN = "ADMIN",
  USER = "USER",
}

export interface IUser {
  id?: string; // add id as optional
  _id?: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  phone?: string;
  picture?: string;
  address?: string;
  isDeleted?: string;
  role: Role;
  createdAt?: Date;
  updatedAt?: Date;
}
export interface IUserMethods {
  matchPassword(enteredPassword: string): Promise<boolean>;
}
// Define the model type to include instance methods
export type IUserModel = Model<IUser, {}, IUserMethods>;
