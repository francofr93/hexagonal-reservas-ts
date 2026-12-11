import { randomUUID } from "node:crypto";
import type { ReservationIdGeneratorPort } from "../../../application/ports/out/ReservationIdGeneratorPort.js";

export class CryptoReservationIdGenerator implements ReservationIdGeneratorPort {
  next(): string {
    return randomUUID();
  }
}
