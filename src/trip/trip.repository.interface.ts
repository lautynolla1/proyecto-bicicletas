import { ITrip } from "./trip.entity";

export interface ITripRepository {
  create(data: {
    user: string;
    bicycle: string;
    unlockCode: string;
    startStation: string;
  }): Promise<ITrip>;

  findActiveByUser(userId: string): Promise<ITrip | null>;

  findById(id: string): Promise<ITrip | null>;

  finish(id: string, endStation: string): Promise<ITrip | null>;

  findHistoryByUser(userId: string): Promise<ITrip[]>;
}
