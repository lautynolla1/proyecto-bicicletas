import { IBicycle, BicycleStatus } from "./bicycle.entity";

export interface IBicycleRepository {
  findAvailable(): Promise<IBicycle[]>;
  findById(id: string): Promise<IBicycle | null>;
  findByCode(code: string): Promise<IBicycle | null>;
  updateStatus(
    id: string,
    status: BicycleStatus,
    unlockCode: string | null
  ): Promise<IBicycle | null>;

  updateStatusAndStation(
    id: string,
    status: BicycleStatus,
    unlockCode: string | null,
    currentStation: string
  ): Promise<IBicycle | null>;
}
