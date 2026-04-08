# FleetFlow

FleetFlow es un MVP para la gestión de flotas de última milla. El proyecto está organizado en tres bloques:

- [backend](backend): API REST en Node.js + TypeScript para conductores, pedidos, asignación, estados y evidencias.
- [frontend](frontend): SPA en React + Vite para los flujos de gestor y conductor.
- [docs/markdown](docs/markdown): documentación funcional, backlog, propuesta técnica y plan de pruebas.
- [tests](tests): pruebas unitarias ejecutables desde el repositorio.

## Alcance del MVP

Historias implementadas:

- HU-01: alta y listado de conductores.
- HU-02: importación de entregas CSV/Excel.
- HU-03: asignación de pedidos a conductor.
- HU-04: vista de hoja de ruta del conductor.
- HU-07: cambio de estado de pedido con timestamp.
- HU-08: subida de evidencias (foto/firma).

Fuera de alcance en esta iteración:

- HU-05 y HU-06: telemetría GPS y mapa en tiempo real.
- HU-09: incidencias detalladas.
- Persistencia relacional y autenticación JWT/RBAC completa.

## Stack

- Backend: Node.js, Express, TypeScript, Zod, Multer, csv-parse, xlsx.
- Frontend: React, Vite, TypeScript.
- Pruebas: Vitest en la carpeta tests.

## Quickstart

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Tests unitarios

```bash
cd tests
npm install
npm test
```

## Documentación

- [Análisis funcional](docs/markdown/Análisis%20funcional%20y%20requisitos.md)
- [Historias de usuario](docs/markdown/Backlog.md)
- [Diseño técnico](docs/markdown/Propuesta%20técnica.md)
- [Plan de pruebas](docs/markdown/Plan%20de%20pruebas%20MVP.md)
