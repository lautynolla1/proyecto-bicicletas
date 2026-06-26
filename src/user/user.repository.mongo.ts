import { IUserRepository } from "./user.repository.interface";
import { IUser, UserModel } from "./user.entity";

export class UserRepositoryMongo implements IUserRepository {
  async create(data: {
    name: string;
    email: string;
    password: string;
  }): Promise<IUser> {
    const user = new UserModel(data);
    return await user.save();
  }

  async findByEmail(email: string): Promise<IUser | null> {
    return await UserModel.findOne({ email });
  }

  async findById(id: string): Promise<IUser | null> {
    return await UserModel.findById(id);
  }
}
