import { Router } from "express";
import { BicycleController } from "./bicycle.controller";
import { BicycleService } from "./bicycle.service";
import { BicycleRepositoryMongo } from "./bicycle.repository.mongo";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

const bicycleRepository = new BicycleRepositoryMongo();
const bicycleService = new BicycleService(bicycleRepository);
const bicycleController = new BicycleController(bicycleService);

router.get("/available", authMiddleware, bicycleController.getAvailable);

export default router;
