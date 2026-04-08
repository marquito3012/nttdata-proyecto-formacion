import {
  Delivery,
  DeliveryStatus,
  Driver,
  DriverStatus,
  EvidenceType,
  ImportDeliveryResult,
} from "./types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000/api";

async function parseResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    let errorMessage = "Error de red";
    try {
      const data = (await response.json()) as { error?: string };
      errorMessage = data.error ?? errorMessage;
    } catch {
      // Si el backend no devuelve JSON, mantenemos un mensaje genérico.
    }

    throw new Error(errorMessage);
  }

  return (await response.json()) as T;
}

export async function listDrivers(): Promise<Driver[]> {
  const response = await fetch(`${API_BASE_URL}/drivers`);
  return parseResponse<Driver[]>(response);
}

export async function createDriver(payload: {
  name: string;
  dni: string;
  license: string;
  phone: string;
}): Promise<Driver> {
  const response = await fetch(`${API_BASE_URL}/drivers`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  return parseResponse<Driver>(response);
}

export async function updateDriverStatus(driverId: string, status: DriverStatus): Promise<Driver> {
  const response = await fetch(`${API_BASE_URL}/drivers/${driverId}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });

  return parseResponse<Driver>(response);
}

export async function importDeliveries(file: File): Promise<ImportDeliveryResult> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_BASE_URL}/deliveries/import`, {
    method: "POST",
    body: formData,
  });

  return parseResponse<ImportDeliveryResult>(response);
}

export async function assignDeliveries(driverId: string, deliveryIds: string[]): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/dispatch/assign`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ driverId, deliveryIds }),
  });

  await parseResponse(response);
}

export async function listDriverDeliveries(driverId: string): Promise<{ driver: Driver; deliveries: Delivery[] }> {
  const response = await fetch(`${API_BASE_URL}/drivers/${driverId}/deliveries`);
  return parseResponse<{ driver: Driver; deliveries: Delivery[] }>(response);
}

export async function updateDeliveryStatus(deliveryId: string, status: DeliveryStatus): Promise<Delivery> {
  const response = await fetch(`${API_BASE_URL}/deliveries/${deliveryId}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });

  return parseResponse<Delivery>(response);
}

export async function uploadEvidence(
  deliveryId: string,
  type: EvidenceType,
  file: File,
): Promise<{ id: string }> {
  const formData = new FormData();
  formData.append("type", type);
  formData.append("file", file);

  const response = await fetch(`${API_BASE_URL}/deliveries/${deliveryId}/evidence`, {
    method: "POST",
    body: formData,
  });

  return parseResponse<{ id: string }>(response);
}
