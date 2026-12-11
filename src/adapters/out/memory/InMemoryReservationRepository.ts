import type { Reservation } from "../../../domain/reservation.js";
import type { ReservationRepositoryPort } from "../../../application/ports/out/ReservationRepositoryPort.js";

export class InMemoryReservationRepository implements ReservationRepositoryPort {
  private readonly items = new Map<string, Reservation>();

  async save(reservation: Reservation): Promise<Reservation> {
    this.items.set(reservation.id, reservation);
    return reservation;
  }

  async findAll(): Promise<Reservation[]> {
    return [...this.items.values()].sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  }
}
