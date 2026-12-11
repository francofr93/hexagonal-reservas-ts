import express from "express";
import { createReservationController } from "./bootstrap/createReservationController.js";
import { createReservationRoutes } from "./adapters/in/http/reservationRoutes.js";

export function createApp() {
  const app = express();
  const controller = createReservationController();

  app.use(express.json());
  app.get("/health", (_request, response) => {
    response.status(200).json({ status: "ok" });
  });
  app.use("/api/reservations", createReservationRoutes(controller));

  return app;
}
