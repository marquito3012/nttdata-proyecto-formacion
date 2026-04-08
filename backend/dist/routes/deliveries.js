import { Router } from "express";
import multer from "multer";
import path from "node:path";
import { z } from "zod";
import { v4 as uuidv4 } from "uuid";
import { config } from "../config.js";
import { createDeliveryFromImport, importDeliveriesFromBuffer } from "../services/importService.js";
import { store } from "../store.js";
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: config.maxUploadSizeBytes },
});
const updateStatusSchema = z.object({
    status: z.enum(["Pendiente", "En tránsito", "Entregado", "Incidencia"]),
});
export const deliveriesRouter = Router();
// Soporte de UI MVP: listado general de pedidos importados.
deliveriesRouter.get("/", (_req, res) => {
    return res.json(store.listDeliveries());
});
deliveriesRouter.get("/:id", (req, res) => {
    const delivery = store.getDeliveryById(req.params.id);
    if (!delivery) {
        return res.status(404).json({ error: "Pedido no encontrado" });
    }
    return res.json(delivery);
});
// HU-02: importación de entregas desde CSV/Excel con reporte de filas erróneas.
deliveriesRouter.post("/import", upload.single("file"), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: "Debes adjuntar un archivo en el campo 'file'" });
    }
    const importResult = importDeliveriesFromBuffer(req.file.originalname, req.file.buffer);
    const imported = importResult.rows.map((row) => {
        const delivery = createDeliveryFromImport(row);
        return store.upsertDelivery(delivery);
    });
    return res.status(201).json({
        importedCount: imported.length,
        errorCount: importResult.errors.length,
        errors: importResult.errors,
    });
});
// HU-07: actualización de estado del pedido con timestamp automático.
deliveriesRouter.patch("/:id/status", (req, res) => {
    const parsed = updateStatusSchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.flatten() });
    }
    const existing = store.getDeliveryById(req.params.id);
    if (!existing) {
        return res.status(404).json({ error: "Pedido no encontrado" });
    }
    if (parsed.data.status === "Entregado" && existing.evidence.length === 0) {
        return res.status(400).json({
            error: "No se puede marcar como Entregado sin foto o firma",
        });
    }
    const timestamp = new Date().toISOString();
    const updated = {
        ...existing,
        status: parsed.data.status,
        statusHistory: [...existing.statusHistory, { status: parsed.data.status, timestamp }],
    };
    store.upsertDelivery(updated);
    return res.json(updated);
});
const evidenceUpload = multer({
    storage: multer.diskStorage({
        destination: path.resolve(process.cwd(), "uploads"),
        filename: (_req, file, cb) => {
            const extension = path.extname(file.originalname) || ".bin";
            cb(null, `${Date.now()}-${uuidv4()}${extension}`);
        },
    }),
    limits: { fileSize: config.maxUploadSizeBytes },
});
const evidenceTypeSchema = z.object({
    type: z.enum(["photo", "signature"]),
});
// HU-08: adjuntar evidencias (foto/firma) y vincularlas al pedido.
deliveriesRouter.post("/:id/evidence", evidenceUpload.single("file"), (req, res) => {
    const parsed = evidenceTypeSchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({ error: "El campo type debe ser 'photo' o 'signature'" });
    }
    if (!req.file || req.file.size === 0) {
        return res.status(400).json({ error: "La evidencia está vacía o no fue enviada" });
    }
    const deliveryId = String(req.params.id);
    const existing = store.getDeliveryById(deliveryId);
    if (!existing) {
        return res.status(404).json({ error: "Pedido no encontrado" });
    }
    const evidence = {
        id: uuidv4(),
        type: parsed.data.type,
        path: req.file.path,
        uploadedAt: new Date().toISOString(),
    };
    const updated = {
        ...existing,
        evidence: [...existing.evidence, evidence],
    };
    store.upsertDelivery(updated);
    return res.status(201).json(evidence);
});
