import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import { TripService } from "./trip.service";

export class TripController {
  constructor(private tripService: TripService) {}

  start = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const userId = req.userId as string;
      const { bicycleId } = req.body;

      if (!bicycleId) {
        res.status(400).json({ error: "bicycleId es obligatorio" });
        return;
      }

      const result = await this.tripService.startTrip({ userId, bicycleId });
      res.status(201).json(result);
    } catch (error: any) {
      const status = error.status || 500;
      const message = error.message || "Error interno del servidor";
      res.status(status).json({ error: message });
    }
  };

  finish = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const userId = req.userId as string;
      const { tripId } = req.params;
      const { endStation } = req.body;

      const result = await this.tripService.finishTrip({
        userId,
        tripId,
        endStation,
      });
      res.status(200).json(result);
    } catch (error: any) {
      const status = error.status || 500;
      const message = error.message || "Error interno del servidor";
      res.status(status).json({ error: message });
    }
  };

  history = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const userId = req.userId as string;
      const result = await this.tripService.getHistory(userId);
      res.status(200).json(result);
    } catch (error: any) {
      const status = error.status || 500;
      const message = error.message || "Error interno del servidor";
      res.status(status).json({ error: message });
    }
  };
}
