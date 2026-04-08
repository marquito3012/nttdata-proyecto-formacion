export type DriverStatus = "Activo" | "Inactivo";
export type DeliveryStatus = "Pendiente" | "En tránsito" | "Entregado" | "Incidencia";
export type EvidenceType = "photo" | "signature";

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
  type: EvidenceType;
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
  navigationUrl?: string;
}

export interface ImportDeliveryResult {
  importedCount: number;
  errorCount: number;
  errors: Array<{ row: number; message: string }>;
}
