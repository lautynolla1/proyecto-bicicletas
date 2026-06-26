import crypto from "crypto";
import { ITripRepository } from "./trip.repository.interface";
import { IBicycleRepository } from "../bicycle/bicycle.repository.interface";

interface StartTripInput {
  userId: string;
  bicycleId: string;
}

interface FinishTripInput {
  userId: string;
  tripId: string;
  endStation: string;
}

export class TripService {
  constructor(
    private tripRepository: ITripRepository,
    private bicycleRepository: IBicycleRepository
  ) {}

  /**
   * Genera un código de desbloqueo aleatorio de 4 dígitos,
   * válido únicamente para este viaje.
   */
  private generateUnlockCode(): string {
    return crypto.randomInt(0, 10000).toString().padStart(4, "0");
  }

  async startTrip(input: StartTripInput) {
    const { userId, bicycleId } = input;

    // 1. El usuario no puede tener otro viaje activo
    const activeTrip = await this.tripRepository.findActiveByUser(userId);
    if (activeTrip) {
      throw {
        status: 409,
        message: "Ya tenés un viaje en curso. Finalizalo antes de retirar otra bicicleta.",
      };
    }

    // 2. La bicicleta debe existir y estar disponible
    const bicycle = await this.bicycleRepository.findById(bicycleId);
    if (!bicycle) {
      throw { status: 404, message: "Bicicleta no encontrada" };
    }
    if (bicycle.status !== "AVAILABLE") {
      throw { status: 409, message: "La bicicleta no está disponible" };
    }

    // 3. Generamos el código de desbloqueo para este viaje
    const unlockCode = this.generateUnlockCode();

    // 4. Marcamos la bicicleta como en uso, con su código de desbloqueo
    await this.bicycleRepository.updateStatus(bicycleId, "IN_USE", unlockCode);

    // 5. Creamos el viaje
    const trip = await this.tripRepository.create({
      user: userId,
      bicycle: bicycleId,
      unlockCode,
      startStation: bicycle.currentStation,
    });

    return {
      tripId: trip._id,
      bicycleCode: bicycle.code,
      unlockCode, // se devuelve una sola vez, al momento de retirar
      startStation: trip.startStation,
      startedAt: trip.startedAt,
    };
  }

  async finishTrip(input: FinishTripInput) {
    const { userId, tripId, endStation } = input;

    if (!endStation) {
      throw { status: 400, message: "endStation es obligatorio" };
    }

    const trip = await this.tripRepository.findById(tripId);
    if (!trip) {
      throw { status: 404, message: "Viaje no encontrado" };
    }

    if (trip.user.toString() !== userId) {
      throw { status: 403, message: "Este viaje no pertenece al usuario autenticado" };
    }

    if (trip.status !== "ACTIVE") {
      throw { status: 409, message: "Este viaje ya fue finalizado" };
    }

    // Liberamos la bicicleta: vuelve a estar disponible, en la estación de destino,
    // y se le borra el unlockCode (ya no es válido)
    const bicycleId = trip.bicycle.toString();
    await this.bicycleRepository.updateStatusAndStation(
      bicycleId,
      "AVAILABLE",
      null,
      endStation
    );

    const finishedTrip = await this.tripRepository.finish(tripId, endStation);

    return {
      tripId: finishedTrip?._id,
      startStation: finishedTrip?.startStation,
      endStation: finishedTrip?.endStation,
      startedAt: finishedTrip?.startedAt,
      endedAt: finishedTrip?.endedAt,
      status: finishedTrip?.status,
    };
  }

  async getHistory(userId: string) {
    const trips = await this.tripRepository.findHistoryByUser(userId);

    return trips.map((trip) => ({
      tripId: trip._id,
      bicycle: trip.bicycle,
      startStation: trip.startStation,
      endStation: trip.endStation,
      status: trip.status,
      startedAt: trip.startedAt,
      endedAt: trip.endedAt,
    }));
  }
}
