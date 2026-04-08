import { describe, expect, it } from "vitest";
import { importDeliveriesFromBuffer, createDeliveryFromImport } from "../backend/src/services/importService.js";
import { store } from "../backend/src/store.js";

function resetStore(): void {
  // El MVP usa almacenamiento en memoria, así que cada prueba debe partir de un estado limpio.
  for (const delivery of store.listDeliveries()) {
    store.upsertDelivery({ ...delivery, driverId: null, routeOrder: null });
  }
}

describe("importDeliveriesFromBuffer", () => {
  it("procesa un CSV valido", () => {
    const csv = Buffer.from("ID Pedido,Cliente,Dirección\nP-001,Cliente A,Calle 1");

    const result = importDeliveriesFromBuffer("entregas.csv", csv);

    expect(result.rows).toEqual([
      { idPedido: "P-001", cliente: "Cliente A", direccion: "Calle 1" },
    ]);
    expect(result.errors).toHaveLength(0);
  });

  it("detecta filas incompletas", () => {
    const csv = Buffer.from("ID Pedido,Cliente,Dirección\nP-002,,Calle 2");

    const result = importDeliveriesFromBuffer("entregas.csv", csv);

    expect(result.rows).toHaveLength(0);
    expect(result.errors).toHaveLength(1);
    expect(result.errors[0]?.row).toBe(2);
  });
});

describe("createDeliveryFromImport", () => {
  it("crea una entrega pendiente con historial inicial", () => {
    const delivery = createDeliveryFromImport({
      idPedido: "P-010",
      cliente: "Cliente B",
      direccion: "Calle 10",
    });

    expect(delivery.id).toBe("P-010");
    expect(delivery.status).toBe("Pendiente");
    expect(delivery.statusHistory).toHaveLength(1);
  });
});

describe("store", () => {
  it("actualiza el estado de un conductor", () => {
    const driver = store.createDriver({
      id: "driver-1",
      name: "Ana",
      dni: "12345678A",
      license: "B",
      phone: "600000000",
      status: "Activo",
      createdAt: new Date().toISOString(),
    });

    const updated = store.updateDriverStatus(driver.id, "Inactivo");

    expect(updated?.status).toBe("Inactivo");
  });

  it("ordena las entregas por routeOrder", () => {
    resetStore();

    store.upsertDelivery({
      id: "D-2",
      customer: "Cliente 2",
      address: "Calle 2",
      status: "Pendiente",
      statusHistory: [],
      driverId: "driver-x",
      routeOrder: 2,
      evidence: [],
    });

    store.upsertDelivery({
      id: "D-1",
      customer: "Cliente 1",
      address: "Calle 1",
      status: "Pendiente",
      statusHistory: [],
      driverId: "driver-x",
      routeOrder: 1,
      evidence: [],
    });

    const result = store.listDeliveriesByDriver("driver-x");

    expect(result.map((item) => item.id)).toEqual(["D-1", "D-2"]);
  });
});
