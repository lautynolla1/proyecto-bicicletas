import { IBicycleRepository } from "./bicycle.repository.interface";

export class BicycleService {
  constructor(private bicycleRepository: IBicycleRepository) {}

  async getAvailableBicycles() {
    const bicycles = await this.bicycleRepository.findAvailable();

    // No exponemos el unlockCode en el listado (solo se entrega al retirar)
    return bicycles.map((b) => ({
      id: b._id,
      code: b.code,
      currentStation: b.currentStation,
      status: b.status,
    }));
  }
}
