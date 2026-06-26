import { Request, Response } from "express";
import { UserService } from "./user.service";

export class UserController {
  constructor(private userService: UserService) {}

  register = async (req: Request, res: Response): Promise<void> => {
    try {
      const { name, email, password } = req.body;
      const result = await this.userService.register({ name, email, password });
      res.status(201).json(result);
    } catch (error: any) {
      const status = error.status || 500;
      const message = error.message || "Error interno del servidor";
      res.status(status).json({ error: message });
    }
  };

  login = async (req: Request, res: Response): Promise<void> => {
    try {
      const { email, password } = req.body;
      const result = await this.userService.login({ email, password });
      res.status(200).json(result);
    } catch (error: any) {
      const status = error.status || 500;
      const message = error.message || "Error interno del servidor";
      res.status(status).json({ error: message });
    }
  };
}
