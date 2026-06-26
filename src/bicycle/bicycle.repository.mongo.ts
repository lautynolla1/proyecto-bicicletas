import { IBicycleRepository } from "./bicycle.repository.interface";
import { IBicycle, BicycleModel, BicycleStatus } from "./bicycle.entity";

export class BicycleRepositoryMongo implements IBicycleRepository {
  async findAvailable(): Promise<IBicycle[]> {
    return await BicycleModel.find({ status: "AVAILABLE" });
  }

  async findById(id: string): Promise<IBicycle | null> {
    return await BicycleModel.findById(id);
  }

  async findByCode(code: string): Promise<IBicycle | null> {
    return await BicycleModel.findOne({ code });
  }

  async updateStatus(
    id: string,
    status: BicycleStatus,
    unlockCode: string | null
  ): Promise<IBicycle | null> {
    return await BicycleModel.findByIdAndUpdate(
      id,
      { status, unlockCode },
      { new: true }
    );
  }

  async updateStatusAndStation(
    id: string,
    status: BicycleStatus,
    unlockCode: string | null,
    currentStation: string
  ): Promise<IBicycle | null> {
    return await BicycleModel.findByIdAndUpdate(
      id,
      { status, unlockCode, currentStation },
      { new: true }
    );
  }
}
