import { ITripRepository } from "./trip.repository.interface";
import { ITrip, TripModel } from "./trip.entity";

export class TripRepositoryMongo implements ITripRepository {
  async create(data: {
    user: string;
    bicycle: string;
    unlockCode: string;
    startStation: string;
  }): Promise<ITrip> {
    const trip = new TripModel(data);
    return await trip.save();
  }

  async findActiveByUser(userId: string): Promise<ITrip | null> {
    return await TripModel.findOne({ user: userId, status: "ACTIVE" });
  }

  async findById(id: string): Promise<ITrip | null> {
    return await TripModel.findById(id);
  }

  async finish(id: string, endStation: string): Promise<ITrip | null> {
    return await TripModel.findByIdAndUpdate(
      id,
      {
        status: "FINISHED",
        endStation,
        endedAt: new Date(),
      },
      { new: true }
    );
  }

  async findHistoryByUser(userId: string): Promise<ITrip[]> {
    return await TripModel.find({ user: userId })
      .sort({ startedAt: -1 })
      .populate("bicycle", "code currentStation");
  }
}
