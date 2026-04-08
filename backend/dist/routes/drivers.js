import { Router } from "express";
import { z } from "zod";
import { v4 as uuidv4 } from "uuid";
import { store } from "../store.js";
const createDriverSchema = z.object({
    name: z.string().min(1),
    dni: z.string().min(1),
    license: z.string().min(1),
    phone: z.string().min(1),
});
const updateStatusSchema = z.object({
    status: z.enum(["Activo", "Inactivo"]),
});
export const driversRouter = Router();
// HU-01: alta de conductores y listado con estado Activo/Inactivo.
driversRouter.post("/", (req, res) => {
    const parsed = createDriverSchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.flatten() });
    }
    const now = new Date().toISOString();
    const driver = store.createDriver({
        id: uuidv4(),
        name: parsed.data.name,
        dni: parsed.data.dni,
        license: parsed.data.license,
        phone: parsed.data.phone,
        status: "Activo",
        createdAt: now,
    });
    return res.status(201).json(driver);
});
driversRouter.get("/", (_req, res) => {
    return res.json(store.listDrivers());
});
driversRouter.patch("/:id/status", (req, res) => {
    const parsed = updateStatusSchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.flatten() });
    }
    const updated = store.updateDriverStatus(req.params.id, parsed.data.status);
    if (!updated) {
        return res.status(404).json({ error: "Conductor no encontrado" });
    }
    return res.json(updated);
});
driversRouter.get("/:id/deliveries", (req, res) => {
    const driver = store.getDriverById(req.params.id);
    if (!driver) {
        return res.status(404).json({ error: "Conductor no encontrado" });
    }
    const deliveries = store.listDeliveriesByDriver(req.params.id).map((delivery) => ({
        ...delivery,
        navigationUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(delivery.address)}`,
    }));
    return res.json({ driver, deliveries });
});
