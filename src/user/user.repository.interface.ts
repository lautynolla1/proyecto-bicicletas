import { IUser } from "./user.entity";

export interface IUserRepository {
  create(data: {
    name: string;
    email: string;
    password: string;
  }): Promise<IUser>;

  findByEmail(email: string): Promise<IUser | null>;

  findById(id: string): Promise<IUser | null>;
}
