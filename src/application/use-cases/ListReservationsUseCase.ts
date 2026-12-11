import type { Reservation } from "../../domain/reservation.js";
import type { ListReservationsPort } from "../ports/in/ListReservationsPort.js";
import type { ReservationRepositoryPort } from "../ports/out/ReservationRepositoryPort.js";

export class ListReservationsUseCase implements ListReservationsPort {
  constructor(private readonly reservations: ReservationRepositoryPort) {}

  async execute(): Promise<Reservation[]> {
    return this.reservations.findAll();
  }
}
