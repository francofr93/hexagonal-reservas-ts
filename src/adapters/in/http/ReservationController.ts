import type { RequestHandler, Response } from "express";
import { InvalidReservationPeriodError } from "../../../domain/reservation.js";
import { InvalidCreateReservationInputError } from "../../../application/errors/InvalidCreateReservationInputError.js";
import type { CreateReservationInput, CreateReservationPort } from "../../../application/ports/in/CreateReservationPort.js";
import type { ListReservationsPort } from "../../../application/ports/in/ListReservationsPort.js";

function requestInput(body: unknown): CreateReservationInput {
  const data = typeof body === "object" && body !== null
    ? body as Record<string, unknown>
    : {};

  return {
    requester: data.requester,
    room: data.room,
    startsAt: data.startsAt,
    endsAt: data.endsAt,
  };
}

function sendError(error: unknown, response: Response): void {
  if (error instanceof InvalidCreateReservationInputError || error instanceof InvalidReservationPeriodError) {
    response.status(400).json({ message: error.message });
    return;
  }
  console.error(error);
  response.status(500).json({ message: "Error interno del servidor." });
}

export class ReservationController {
  constructor(
    private readonly createReservation: CreateReservationPort,
    private readonly listReservations: ListReservationsPort,
  ) {}

  readonly create: RequestHandler = async (request, response) => {
    try {
      const reservation = await this.createReservation.execute(requestInput(request.body));
      response.status(201).json(reservation);
    } catch (error) {
      sendError(error, response);
    }
  };

  readonly list: RequestHandler = async (_request, response) => {
    try {
      const reservations = await this.listReservations.execute();
      response.status(200).json(reservations);
    } catch (error) {
      sendError(error, response);
    }
  };
}
