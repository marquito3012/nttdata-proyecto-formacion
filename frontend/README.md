# FleetFlow Frontend (MVP)

Aplicación web mínima para las historias priorizadas de FleetFlow, conectada al backend REST.

## Historias cubiertas

- HU-01: Alta y listado de conductores
- HU-02: Importación de pedidos por CSV/Excel
- HU-03: Asignación de pedidos a conductor
- HU-04: Vista de hoja de ruta del conductor
- HU-07: Cambio de estado de pedido
- HU-08: Subida de evidencias (foto/firma)

## Requisitos

- Node.js 20+
- Backend FleetFlow levantado en puerto 3000 (o ajustar variable de entorno)

## Configuración

1. Crear variables de entorno desde `.env.example`.
2. Definir `VITE_API_BASE_URL` si el backend no está en `http://localhost:3000/api`.

## Ejecución

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Fuera de alcance en este MVP

- Mapa en tiempo real (HU-06)
- Telemetría GPS background (HU-05)
- Formulario de incidencias detalladas (HU-09)
