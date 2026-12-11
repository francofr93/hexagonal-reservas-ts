import type { Reservation } from "../../../domain/reservation.js";

export interface ReservationRepositoryPort {
  save(reservation: Reservation): Promise<Reservation>;
  findAll(): Promise<Reservation[]>;
}
