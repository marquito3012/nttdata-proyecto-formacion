import { parse } from "csv-parse/sync";
import * as XLSX from "xlsx";
function normalizeHeader(value) {
    return value.trim().toLowerCase();
}
function readCsv(buffer) {
    return parse(buffer, {
        columns: true,
        skip_empty_lines: true,
        trim: true,
    });
}
function readExcel(buffer) {
    const workbook = XLSX.read(buffer, { type: "buffer" });
    const firstSheetName = workbook.SheetNames[0];
    const firstSheet = workbook.Sheets[firstSheetName];
    return XLSX.utils.sheet_to_json(firstSheet, { defval: "" });
}
function mapRows(rawRows) {
    const result = { rows: [], errors: [] };
    rawRows.forEach((raw, index) => {
        const rowNumber = index + 2;
        const normalized = {};
        for (const [key, value] of Object.entries(raw)) {
            normalized[normalizeHeader(key)] = String(value ?? "").trim();
        }
        const idPedido = normalized["id pedido"] || normalized["id_pedido"] || normalized["pedido"];
        const cliente = normalized["cliente"];
        const direccion = normalized["dirección"] || normalized["direccion"];
        if (!idPedido || !cliente || !direccion) {
            result.errors.push({
                row: rowNumber,
                message: "Faltan columnas requeridas: ID Pedido, Cliente o Dirección",
            });
            return;
        }
        result.rows.push({ idPedido, cliente, direccion });
    });
    return result;
}
export function importDeliveriesFromBuffer(filename, buffer) {
    const lower = filename.toLowerCase();
    const rawRows = lower.endsWith(".csv") ? readCsv(buffer) : readExcel(buffer);
    return mapRows(rawRows);
}
export function createDeliveryFromImport(input) {
    const timestamp = new Date().toISOString();
    return {
        id: input.idPedido,
        customer: input.cliente,
        address: input.direccion,
        status: "Pendiente",
        statusHistory: [{ status: "Pendiente", timestamp }],
        driverId: null,
        routeOrder: null,
        evidence: [],
    };
}
