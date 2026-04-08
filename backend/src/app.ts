import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { driversRouter } from "./routes/drivers.js";
import { deliveriesRouter } from "./routes/deliveries.js";
import { dispatchRouter } from "./routes/dispatch.js";

export const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

app.get("/health", (_req, res) => {
  return res.json({ status: "ok" });
});

app.use("/api/drivers", driversRouter);
app.use("/api/deliveries", deliveriesRouter);
app.use("/api/dispatch", dispatchRouter);

app.use((error: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  // Mantenemos un manejador central para evitar respuestas inconsistentes ante errores no controlados.
  console.error(error);
  return res.status(500).json({ error: "Error interno del servidor" });
});
