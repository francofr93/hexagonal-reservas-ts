import { buildReservation, type Reservation, type ReservationDetails } from "../../domain/reservation.js";
import { InvalidCreateReservationInputError } from "../errors/InvalidCreateReservationInputError.js";
import type { CreateReservationInput, CreateReservationPort } from "../ports/in/CreateReservationPort.js";
import type { ReservationIdGeneratorPort } from "../ports/out/ReservationIdGeneratorPort.js";
import type { ReservationRepositoryPort } from "../ports/out/ReservationRepositoryPort.js";

export class CreateReservationUseCase implements CreateReservationPort {
  constructor(
    private readonly reservations: ReservationRepositoryPort,
    private readonly ids: ReservationIdGeneratorPort,
  ) {}

  async execute(input: CreateReservationInput): Promise<Reservation> {
    const details = this.validateInput(input);
    const reservation = buildReservation(this.ids.next(), details);
    return this.reservations.save(reservation);
  }

  private validateInput(input: CreateReservationInput): ReservationDetails {
    const requester = this.requiredText(input.requester, "requester");
    const room = this.requiredText(input.room, "room");
    return {
      requester,
      room,
      startsAt: this.validDate(input.startsAt, "startsAt"),
      endsAt: this.validDate(input.endsAt, "endsAt"),
    };
  }

  private requiredText(value: unknown, field: string): string {
    if (typeof value !== "string" || value.trim().length === 0) {
      throw new InvalidCreateReservationInputError(`${field} es obligatorio y debe ser texto.`);
    }
    return value.trim();
  }

  private validDate(value: unknown, field: string): Date {
    const isoDateTime = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;
    if (typeof value !== "string" || !isoDateTime.test(value)) {
      throw new InvalidCreateReservationInputError(`${field} debe ser una fecha ISO con zona horaria.`);
    }

    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) {
      throw new InvalidCreateReservationInputError(`${field} no representa una fecha válida.`);
    }
    return parsed;
  }
}
