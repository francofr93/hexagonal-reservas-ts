export interface ReservationDetails {
  requester: string;
  room: string;
  startsAt: Date;
  endsAt: Date;
}

export interface Reservation {
  id: string;
  requester: string;
  room: string;
  startsAt: string;
  endsAt: string;
}

/** Representa una regla de negocio incumplida en una reserva. */
export class InvalidReservationPeriodError extends Error {
  constructor() {
    super("endsAt debe ser posterior a startsAt.");
    this.name = "InvalidReservationPeriodError";
  }
}

/** Construye una reserva válida a partir de datos ya normalizados por la aplicación. */
export function buildReservation(id: string, details: ReservationDetails): Reservation {
  if (details.startsAt >= details.endsAt) {
    throw new InvalidReservationPeriodError();
  }

  return {
    id,
    requester: details.requester,
    room: details.room,
    startsAt: details.startsAt.toISOString(),
    endsAt: details.endsAt.toISOString(),
  };
}
