import type { Role } from "@/constant";

export interface IUser {
  id?: string; // add id as optional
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
