import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { IUserRepository } from "./user.repository.interface";

const SALT_ROUNDS = 10;

interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

interface LoginInput {
  email: string;
  password: string;
}

export class UserService {
  constructor(private userRepository: IUserRepository) {}

  async register(input: RegisterInput) {
    const { name, email, password } = input;

    if (!name || !email || !password) {
      throw { status: 400, message: "name, email y password son obligatorios" };
    }

    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw { status: 409, message: "Ya existe un usuario con ese email" };
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const user = await this.userRepository.create({
      name,
      email,
      password: hashedPassword,
    });

    // Nunca devolvemos el password, ni hasheado
    return {
      id: user._id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
    };
  }

  async login(input: LoginInput) {
    const { email, password } = input;

    if (!email || !password) {
      throw { status: 400, message: "email y password son obligatorios" };
    }

    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw { status: 401, message: "Credenciales inválidas" };
    }

    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) {
      throw { status: 401, message: "Credenciales inválidas" };
    }

    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      throw { status: 500, message: "JWT_SECRET no configurado en el servidor" };
    }

    const token = jwt.sign(
      { userId: user._id, email: user.email },
      jwtSecret,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1d" } as jwt.SignOptions
    );

    return {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    };
  }
}
