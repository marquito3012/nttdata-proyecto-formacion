# FleetFlow Backend (MVP)

Implementación mínima funcional basada en historias de prioridad **Alta** del backlog:

- HU-01: Alta/listado de conductores
- HU-02: Importación de entregas por CSV/Excel
- HU-03: Asignación de pedidos a conductor
- HU-04: Consulta de entregas por conductor
- HU-07: Cambio de estado del pedido con timestamp
- HU-08: Subida de evidencias (foto/firma)

## Requisitos

- Node.js 20+

## Instalación

```bash
npm install
```

## Ejecución en desarrollo

```bash
npm run dev
```

## Build

```bash
npm run build
npm start
```

## Endpoints MVP

### Salud
- `GET /health`

### Conductores (HU-01)
- `POST /api/drivers`
- `GET /api/drivers`
- `PATCH /api/drivers/:id/status`

Body ejemplo alta conductor:

```json
{
  "name": "Laura Pérez",
  "dni": "12345678A",
  "license": "B",
  "phone": "+34600000000"
}
```

### Importación de pedidos (HU-02)
- `POST /api/deliveries/import` (multipart, campo `file`)

Columnas esperadas: `ID Pedido`, `Cliente`, `Dirección`.

### Asignación (HU-03)
- `POST /api/dispatch/assign`

```json
{
  "driverId": "uuid-del-conductor",
  "deliveryIds": ["P-001", "P-002"]
}
```

### Vista conductor (HU-04)
- `GET /api/drivers/:id/deliveries`

### Estado de pedido (HU-07)
- `PATCH /api/deliveries/:id/status`

```json
{
  "status": "Entregado"
}
```

Estados permitidos: `Pendiente`, `En tránsito`, `Entregado`, `Incidencia`.

### Evidencias (HU-08)
- `POST /api/deliveries/:id/evidence` (multipart)

Campos:
- `type`: `photo` o `signature`
- `file`: archivo de imagen/firma

## Fuera de alcance en este MVP

- Telemetría GPS en tiempo real (HU-05, HU-06)
- Reporte detallado de incidencias (HU-09)
- Persistencia en base de datos relacional (actualmente en memoria)
- Autenticación JWT/RBAC completa

Estos puntos se pueden agregar en iteraciones siguientes sin romper la API actual.
