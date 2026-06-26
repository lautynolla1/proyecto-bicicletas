import { Router } from "express";
import { UserController } from "./user.controller";
import { UserService } from "./user.service";
import { UserRepositoryMongo } from "./user.repository.mongo";

const router = Router();

const userRepository = new UserRepositoryMongo();
const userService = new UserService(userRepository);
const userController = new UserController(userService);

router.post("/register", userController.register);
router.post("/login", userController.login);

export default router;
