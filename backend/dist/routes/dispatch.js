import { Router } from "express";
import { z } from "zod";
import { store } from "../store.js";
const assignSchema = z.object({
    driverId: z.string().min(1),
    deliveryIds: z.array(z.string().min(1)).min(1),
});
export const dispatchRouter = Router();
// HU-03: asigna pedidos a un conductor garantizando exclusividad en rutas activas.
dispatchRouter.post("/assign", (req, res) => {
    const parsed = assignSchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.flatten() });
    }
    const driver = store.getDriverById(parsed.data.driverId);
    if (!driver) {
        return res.status(404).json({ error: "Conductor no encontrado" });
    }
    if (driver.status !== "Activo") {
        return res.status(400).json({ error: "Solo se pueden asignar pedidos a conductores activos" });
    }
    const existingRouteCount = store.listDeliveriesByDriver(parsed.data.driverId).length;
    const updatedDeliveries = [];
    for (const [index, deliveryId] of parsed.data.deliveryIds.entries()) {
        const delivery = store.getDeliveryById(deliveryId);
        if (!delivery) {
            return res.status(404).json({ error: `Pedido no encontrado: ${deliveryId}` });
        }
        if (delivery.driverId && delivery.driverId !== parsed.data.driverId) {
            return res.status(409).json({
                error: `El pedido ${deliveryId} ya está asignado a otro conductor`,
            });
        }
        const updated = {
            ...delivery,
            driverId: parsed.data.driverId,
            routeOrder: delivery.routeOrder ?? existingRouteCount + index + 1,
        };
        store.upsertDelivery(updated);
        updatedDeliveries.push(updated);
    }
    return res.json({
        message: "Asignación realizada y notificación pendiente de integración móvil",
        assignedCount: updatedDeliveries.length,
        deliveries: updatedDeliveries,
    });
});
