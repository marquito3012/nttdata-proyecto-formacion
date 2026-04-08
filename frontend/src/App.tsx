import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  assignDeliveries,
  createDriver,
  importDeliveries,
  listDriverDeliveries,
  listDrivers,
  updateDeliveryStatus,
  updateDriverStatus,
  uploadEvidence,
} from "./api";
import { Delivery, DeliveryStatus, Driver, DriverStatus, EvidenceType } from "./types";

type RoleView = "gestor" | "conductor";

const DELIVERY_STATUSES: DeliveryStatus[] = ["Pendiente", "En tránsito", "Entregado", "Incidencia"];

function App() {
  const [roleView, setRoleView] = useState<RoleView>("gestor");
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [selectedDriverId, setSelectedDriverId] = useState("");
  const [driverDeliveries, setDriverDeliveries] = useState<Delivery[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [driverForm, setDriverForm] = useState({
    name: "",
    dni: "",
    license: "",
    phone: "",
  });

  const [importFile, setImportFile] = useState<File | null>(null);
  const [assignIds, setAssignIds] = useState("");

  const selectedDriver = useMemo(
    () => drivers.find((driver) => driver.id === selectedDriverId) ?? null,
    [drivers, selectedDriverId],
  );

  useEffect(() => {
    void refreshDrivers();
  }, []);

  async function refreshDrivers(): Promise<void> {
    try {
      setLoading(true);
      setError("");
      const data = await listDrivers();
      setDrivers(data);

      if (!selectedDriverId && data.length > 0) {
        setSelectedDriverId(data[0].id);
      }
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "No se pudo cargar la lista de conductores");
    } finally {
      setLoading(false);
    }
  }

  async function refreshDriverDeliveries(driverId: string): Promise<void> {
    if (!driverId) {
      setDriverDeliveries([]);
      return;
    }

    try {
      setLoading(true);
      setError("");
      const data = await listDriverDeliveries(driverId);
      setDriverDeliveries(data.deliveries);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "No se pudo cargar la hoja de ruta");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void refreshDriverDeliveries(selectedDriverId);
  }, [selectedDriverId]);

  async function handleCreateDriver(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    try {
      setLoading(true);
      setError("");
      setMessage("");
      await createDriver(driverForm);
      setDriverForm({ name: "", dni: "", license: "", phone: "" });
      setMessage("Conductor creado correctamente.");
      await refreshDrivers();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "No se pudo crear el conductor");
    } finally {
      setLoading(false);
    }
  }

  async function handleImportDeliveries(): Promise<void> {
    if (!importFile) {
      setError("Debes seleccionar un archivo CSV o Excel.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");
      const result = await importDeliveries(importFile);
      setMessage(`Importación completada: ${result.importedCount} pedidos y ${result.errorCount} errores.`);
      if (selectedDriverId) {
        await refreshDriverDeliveries(selectedDriverId);
      }
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "No se pudo importar el archivo");
    } finally {
      setLoading(false);
    }
  }

  async function handleAssignDeliveries(): Promise<void> {
    if (!selectedDriverId) {
      setError("Selecciona un conductor para asignar pedidos.");
      return;
    }

    const deliveryIds = assignIds
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean);

    if (deliveryIds.length === 0) {
      setError("Introduce al menos un ID de pedido.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");
      await assignDeliveries(selectedDriverId, deliveryIds);
      setAssignIds("");
      setMessage("Pedidos asignados correctamente.");
      await refreshDriverDeliveries(selectedDriverId);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "No se pudo asignar la ruta");
    } finally {
      setLoading(false);
    }
  }

  async function handleToggleDriverStatus(driverId: string, status: DriverStatus): Promise<void> {
    const nextStatus: DriverStatus = status === "Activo" ? "Inactivo" : "Activo";

    try {
      setLoading(true);
      setError("");
      setMessage("");
      await updateDriverStatus(driverId, nextStatus);
      setMessage("Estado del conductor actualizado.");
      await refreshDrivers();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "No se pudo cambiar el estado del conductor");
    } finally {
      setLoading(false);
    }
  }

  async function handleDeliveryStatus(deliveryId: string, status: DeliveryStatus): Promise<void> {
    try {
      setLoading(true);
      setError("");
      await updateDeliveryStatus(deliveryId, status);
      setMessage(`Pedido ${deliveryId} actualizado a ${status}.`);
      await refreshDriverDeliveries(selectedDriverId);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "No se pudo actualizar el estado del pedido");
    } finally {
      setLoading(false);
    }
  }

  async function handleUploadEvidence(deliveryId: string, evidenceType: EvidenceType, file: File | null): Promise<void> {
    if (!file) {
      setError("Debes seleccionar un archivo para subir evidencia.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      await uploadEvidence(deliveryId, evidenceType, file);
      setMessage(`Evidencia subida para el pedido ${deliveryId}.`);
      await refreshDriverDeliveries(selectedDriverId);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "No se pudo subir la evidencia");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-shell">
      <header className="hero">
        <p className="hero-tag">FleetFlow MVP</p>
        <h1>Gestión de última milla</h1>
        <p className="hero-copy">Operaciones mínimas de gestor y conductor sobre las historias priorizadas.</p>
      </header>

      <section className="toolbar card">
        <div className="role-toggle" role="group" aria-label="Cambiar vista">
          <button className={roleView === "gestor" ? "active" : ""} onClick={() => setRoleView("gestor")}>
            Vista Gestor
          </button>
          <button className={roleView === "conductor" ? "active" : ""} onClick={() => setRoleView("conductor")}>
            Vista Conductor
          </button>
        </div>

        <label>
          Conductor activo en pantalla
          <select
            value={selectedDriverId}
            onChange={(event) => {
              setSelectedDriverId(event.target.value);
              setMessage("");
              setError("");
            }}
          >
            <option value="">Selecciona un conductor</option>
            {drivers.map((driver) => (
              <option key={driver.id} value={driver.id}>
                {driver.name} ({driver.status})
              </option>
            ))}
          </select>
        </label>
      </section>

      {message ? <p className="notice success">{message}</p> : null}
      {error ? <p className="notice error">{error}</p> : null}

      {roleView === "gestor" ? (
        <main className="grid-layout">
          <section className="card">
            <h2>HU-01 Alta de conductores</h2>
            <form className="stack" onSubmit={handleCreateDriver}>
              <input
                placeholder="Nombre"
                value={driverForm.name}
                onChange={(event) => setDriverForm((prev) => ({ ...prev, name: event.target.value }))}
                required
              />
              <input
                placeholder="DNI"
                value={driverForm.dni}
                onChange={(event) => setDriverForm((prev) => ({ ...prev, dni: event.target.value }))}
                required
              />
              <input
                placeholder="Licencia"
                value={driverForm.license}
                onChange={(event) => setDriverForm((prev) => ({ ...prev, license: event.target.value }))}
                required
              />
              <input
                placeholder="Teléfono"
                value={driverForm.phone}
                onChange={(event) => setDriverForm((prev) => ({ ...prev, phone: event.target.value }))}
                required
              />
              <button type="submit" disabled={loading}>
                Crear conductor
              </button>
            </form>

            <ul className="list">
              {drivers.map((driver) => (
                <li key={driver.id}>
                  <strong>{driver.name}</strong>
                  <span>{driver.dni}</span>
                  <span>{driver.phone}</span>
                  <button onClick={() => void handleToggleDriverStatus(driver.id, driver.status)}>
                    {driver.status === "Activo" ? "Desactivar" : "Activar"}
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section className="card">
            <h2>HU-02 Importar entregas</h2>
            <div className="stack">
              <input
                type="file"
                accept=".csv,.xls,.xlsx"
                onChange={(event) => setImportFile(event.target.files?.[0] ?? null)}
              />
              <button onClick={() => void handleImportDeliveries()} disabled={loading}>
                Importar archivo
              </button>
            </div>

            <h2>HU-03 Asignar pedidos</h2>
            <p className="hint">Introduce IDs separados por coma. Ejemplo: P-1001,P-1002</p>
            <div className="stack">
              <input
                placeholder="IDs de pedido"
                value={assignIds}
                onChange={(event) => setAssignIds(event.target.value)}
              />
              <button onClick={() => void handleAssignDeliveries()} disabled={loading}>
                Asignar al conductor seleccionado
              </button>
            </div>
          </section>
        </main>
      ) : (
        <main className="card conductor-board">
          <h2>HU-04 / HU-07 / HU-08 Hoja del conductor</h2>
          {selectedDriver ? <p className="hint">Conductor: {selectedDriver.name}</p> : null}

          {driverDeliveries.length === 0 ? (
            <p className="hint">No hay entregas asignadas.</p>
          ) : (
            <ul className="delivery-list">
              {driverDeliveries.map((delivery) => (
                <li key={delivery.id} className="delivery-item">
                  <header>
                    <strong>{delivery.id}</strong>
                    <span>{delivery.customer}</span>
                    <span>{delivery.address}</span>
                    {delivery.navigationUrl ? (
                      <a href={delivery.navigationUrl} target="_blank" rel="noreferrer">
                        Iniciar navegación
                      </a>
                    ) : null}
                  </header>

                  <div className="status-row">
                    <span>Estado actual: {delivery.status}</span>
                    <select
                      value={delivery.status}
                      onChange={(event) => void handleDeliveryStatus(delivery.id, event.target.value as DeliveryStatus)}
                    >
                      {DELIVERY_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>

                  <EvidenceForm
                    deliveryId={delivery.id}
                    onUpload={(type, file) => void handleUploadEvidence(delivery.id, type, file)}
                  />
                </li>
              ))}
            </ul>
          )}
        </main>
      )}
    </div>
  );
}

interface EvidenceFormProps {
  deliveryId: string;
  onUpload: (type: EvidenceType, file: File | null) => void;
}

function EvidenceForm({ deliveryId, onUpload }: EvidenceFormProps) {
  const [type, setType] = useState<EvidenceType>("photo");
  const [file, setFile] = useState<File | null>(null);

  return (
    <div className="evidence-box">
      <label>
        Evidencia
        <select value={type} onChange={(event) => setType(event.target.value as EvidenceType)}>
          <option value="photo">Foto</option>
          <option value="signature">Firma</option>
        </select>
      </label>
      <input type="file" accept="image/*" onChange={(event) => setFile(event.target.files?.[0] ?? null)} />
      <button
        onClick={() => onUpload(type, file)}
        disabled={!file}
        title={`Subir evidencia del pedido ${deliveryId}`}
      >
        Subir evidencia
      </button>
    </div>
  );
}

export default App;
