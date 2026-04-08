export type DriverStatus = "Activo" | "Inactivo";

export type DeliveryStatus = "Pendiente" | "En tránsito" | "Entregado" | "Incidencia";

export interface Driver {
  id: string;
  name: string;
  dni: string;
  license: string;
  phone: string;
  status: DriverStatus;
  createdAt: string;
}

export interface DeliveryStatusLog {
  status: DeliveryStatus;
  timestamp: string;
}

export interface DeliveryEvidence {
  id: string;
  type: "photo" | "signature";
  path: string;
  uploadedAt: string;
}

export interface Delivery {
  id: string;
  customer: string;
  address: string;
  status: DeliveryStatus;
  statusHistory: DeliveryStatusLog[];
  driverId: string | null;
  routeOrder: number | null;
  evidence: DeliveryEvidence[];
}
