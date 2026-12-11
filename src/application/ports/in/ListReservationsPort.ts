import type { Reservation } from "../../../domain/reservation.js";

export interface ListReservationsPort {
  execute(): Promise<Reservation[]>;
}
