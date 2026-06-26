import { Router } from "express";
import { TripController } from "./trip.controller";
import { TripService } from "./trip.service";
import { TripRepositoryMongo } from "./trip.repository.mongo";
import { BicycleRepositoryMongo } from "../bicycle/bicycle.repository.mongo";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

const tripRepository = new TripRepositoryMongo();
const bicycleRepository = new BicycleRepositoryMongo();
const tripService = new TripService(tripRepository, bicycleRepository);
const tripController = new TripController(tripService);

// Retirar bicicleta (genera el código de desbloqueo)
router.post("/start", authMiddleware, tripController.start);

// Finalizar viaje
router.patch("/:tripId/finish", authMiddleware, tripController.finish);

// Historial de viajes del usuario autenticado
router.get("/history", authMiddleware, tripController.history);

export default router;
