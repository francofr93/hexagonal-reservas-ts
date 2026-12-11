import { CreateReservationUseCase } from "../application/use-cases/CreateReservationUseCase.js";
import { ListReservationsUseCase } from "../application/use-cases/ListReservationsUseCase.js";
import { CryptoReservationIdGenerator } from "../adapters/out/system/CryptoReservationIdGenerator.js";
import { InMemoryReservationRepository } from "../adapters/out/memory/InMemoryReservationRepository.js";
import { ReservationController } from "../adapters/in/http/ReservationController.js";

export function createReservationController(): ReservationController {
  const repository = new InMemoryReservationRepository();
  const idGenerator = new CryptoReservationIdGenerator();
  const createReservation = new CreateReservationUseCase(repository, idGenerator);
  const listReservations = new ListReservationsUseCase(repository);

  return new ReservationController(createReservation, listReservations);
}
