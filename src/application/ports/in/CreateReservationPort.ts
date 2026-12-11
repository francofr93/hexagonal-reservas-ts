import type { Reservation } from "../../../domain/reservation.js";

/** Datos externos recibidos por la operación; aún no están validados. */
export interface CreateReservationInput {
  requester: unknown;
  room: unknown;
  startsAt: unknown;
  endsAt: unknown;
}

export interface CreateReservationPort {
  execute(input: CreateReservationInput): Promise<Reservation>;
}
