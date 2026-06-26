import { Request, Response } from "express";
import { BicycleService } from "./bicycle.service";

export class BicycleController {
  constructor(private bicycleService: BicycleService) {}

  getAvailable = async (req: Request, res: Response): Promise<void> => {
    try {
      const bicycles = await this.bicycleService.getAvailableBicycles();
      res.status(200).json(bicycles);
    } catch (error: any) {
      const status = error.status || 500;
      const message = error.message || "Error interno del servidor";
      res.status(status).json({ error: message });
    }
  };
}
