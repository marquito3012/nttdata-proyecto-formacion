# Plan de Pruebas - FleetFlow MVP

## 1. Objetivo

Definir la estrategia de validacion del MVP de FleetFlow para asegurar que las historias de usuario implementadas de prioridad Alta cumplen sus criterios de aceptacion funcional, tecnico y de calidad minima antes de la entrega.

## 2. Alcance

### En alcance

- HU-01: Alta y listado de conductores.
- HU-02: Importacion de entregas desde CSV/Excel.
- HU-03: Asignacion de pedidos a conductor.
- HU-04: Consulta de hoja de ruta del conductor.
- HU-07: Cambio de estado de pedido con timestamp.
- HU-08: Subida de evidencias (foto/firma) por pedido.
- Integracion frontend-backend para los flujos anteriores.

### Fuera de alcance

- HU-05 y HU-06 (tracking y mapa en tiempo real).
- HU-09 (incidencias detalladas).
- Persistencia relacional y autenticacion completa (JWT/RBAC).
- Pruebas de carga avanzada y seguridad ofensiva profunda.

## 3. Tipos de prueba

1. Pruebas unitarias (logica aislada)
- Validaciones de payload.
- Parseo y mapeo de archivos CSV/Excel.

2. Pruebas de integracion API
- Endpoints REST del backend y reglas de negocio.
- Flujos con multipart para importacion/evidencias.

3. Pruebas funcionales E2E (UI + API)
- Recorrido completo de gestor y conductor sobre HU priorizadas.

4. Pruebas de regresion basica
- Verificacion de que HU previas siguen funcionando tras cambios.

5. Pruebas no funcionales basicas
- Usabilidad minima (navegacion y mensajes de error).
- Compatibilidad basica de navegador (Chrome/Edge actual).

## 4. Entorno de pruebas

- Backend: Node.js 20+, Express, ejecucion local.
- Frontend: React + Vite, ejecucion local.
- Datos: archivos de prueba CSV/XLSX con casos validos y filas invalidas.
- Herramientas sugeridas:
- API: Postman o coleccion HTTP.
- E2E: Playwright o Cypress (fase siguiente).
- Evidencias: capturas de pantalla, logs, respuestas JSON, artefactos build.

## 5. Casos de prueba prioritarios y trazabilidad

| ID Caso | Prioridad | HU relacionada | Tipo | Descripcion | Resultado esperado |
| :--- | :--- | :--- | :--- | :--- | :--- |
| CP-01 | Alta | HU-01 | Integracion API | Crear conductor con campos validos | 201, conductor creado con estado Activo |
| CP-02 | Alta | HU-01 | Integracion API | Crear conductor con campo obligatorio vacio | 400 con detalle de validacion |
| CP-03 | Alta | HU-01 | Funcional UI | Alta de conductor desde formulario y visualizacion en listado | Conductor visible en lista con estado Activo/Inactivo |
| CP-04 | Alta | HU-02 | Integracion API | Importar CSV valido con columnas requeridas | 201 con importedCount > 0 y errorCount = 0 |
| CP-05 | Alta | HU-02 | Integracion API | Importar archivo con filas incompletas | 201 con errors por fila y detalle de row/message |
| CP-06 | Alta | HU-03 | Integracion API | Asignar pedidos existentes a conductor activo | 200, assignedCount correcto y routeOrder asignado |
| CP-07 | Alta | HU-03 | Integracion API | Intentar asignar pedido ya asignado a otro conductor | 409 con mensaje de conflicto |
| CP-08 | Alta | HU-04 | Integracion API | Obtener entregas por conductor | 200 con lista ordenada y navigationUrl por entrega |
| CP-09 | Alta | HU-04 | Funcional UI | Vista conductor muestra entregas y acceso a navegacion | Lista visible, enlace de navegacion disponible |
| CP-10 | Alta | HU-07 | Integracion API | Actualizar estado a En transito/Entregado | 200, estado actualizado y statusHistory incrementado |
| CP-11 | Alta | HU-07 | Funcional UI | Cambio de estado desde selector en vista conductor | Estado reflejado en UI y mensaje de confirmacion |
| CP-12 | Alta | HU-08 | Integracion API | Subir evidencia foto/firma con archivo valido | 201, evidencia creada y asociada al pedido |
| CP-13 | Alta | HU-08 | Integracion API | Subir evidencia sin archivo o archivo vacio | 400 con mensaje de error |
| CP-14 | Media | HU-01,03,04,07,08 | E2E | Flujo extremo a extremo: alta -> importacion -> asignacion -> ejecucion entrega -> evidencia | Flujo completo sin errores bloqueantes |

## 6. Detalle de casos criticos (resumen operativo)

### CP-06 Asignacion de pedidos (HU-03)

- Precondiciones:
- Existe conductor Activo.
- Existen pedidos importados en estado Pendiente.
- Pasos:
- Enviar POST a /api/dispatch/assign con driverId y deliveryIds.
- Verificar respuesta y consultar /api/drivers/:id/deliveries.
- Esperado:
- Pedido asignado solo a un conductor.
- Orden de ruta establecido.

### CP-10 Cambio de estado con trazabilidad (HU-07)

- Precondiciones:
- Pedido asignado a conductor.
- Pasos:
- Enviar PATCH /api/deliveries/:id/status con nuevo estado.
- Consultar pedido en hoja de ruta del conductor.
- Esperado:
- Estado actualizado.
- Registro de timestamp agregado en statusHistory.

### CP-12 Evidencia de entrega (HU-08)

- Precondiciones:
- Pedido existente.
- Archivo de imagen de prueba.
- Pasos:
- Enviar POST multipart /api/deliveries/:id/evidence con type y file.
- Esperado:
- Evidencia persistida en storage local y vinculada al pedido.

## 7. Criterios de entrada

1. Codigo compilando sin errores:
- Backend: npm run typecheck y npm run build en verde.
- Frontend: npm run build en verde.
2. Entorno de pruebas disponible (backend y frontend levantados).
3. Datos de prueba preparados (CSV/XLSX validos e invalidos, imagenes de evidencia).
4. Historias de usuario de alcance implementadas y desplegadas en rama de pruebas.

## 8. Criterios de salida

1. 100% de casos de prioridad Alta ejecutados.
2. 100% de casos Alta en estado Passed o con workaround aprobado por Product Owner.
3. Sin defectos criticos ni altos abiertos en HU priorizadas.
4. Evidencias completas almacenadas y trazables por ID de caso.
5. Aprobacion conjunta de QA/Desarrollo para pasar a demo o entrega.

## 9. Riesgos de prueba y mitigacion

| Riesgo | Impacto | Prob. | Mitigacion |
| :--- | :--- | :--- | :--- |
| Datos en memoria se pierden al reiniciar backend | Alto | Alta | Ejecutar suites en una sola sesion y usar scripts de preparacion de datos |
| Diferencias de formato CSV/XLSX | Medio | Alta | Definir plantillas de archivo y casos de borde de cabeceras |
| Errores por subida de ficheros (peso/formato) | Medio | Media | Incluir set de archivos validos, vacios y corruptos |
| Dependencia de backend local para UI | Alto | Media | Pruebas de humo API previas a E2E |
| Cobertura parcial al no incluir HU medias | Medio | Alta | Declarar fuera de alcance y planificar fase 2 |

## 10. Evidencias esperadas

1. Evidencia tecnica
- Resultado de builds de backend y frontend.
- Logs de ejecucion de pruebas API/E2E.
- Respuestas HTTP (status + payload) de cada caso.

2. Evidencia funcional
- Capturas de UI por flujo critico (alta, importacion, asignacion, cambio de estado, evidencia).
- Video corto del flujo E2E CP-14 (opcional recomendado).

3. Evidencia de trazabilidad
- Matriz HU -> Casos -> Resultado.
- Listado de defectos encontrados con severidad y estado.

## 11. Matriz de trazabilidad HU - Casos

| HU | Casos asociados |
| :--- | :--- |
| HU-01 | CP-01, CP-02, CP-03 |
| HU-02 | CP-04, CP-05 |
| HU-03 | CP-06, CP-07 |
| HU-04 | CP-08, CP-09 |
| HU-07 | CP-10, CP-11 |
| HU-08 | CP-12, CP-13 |

## 12. Entregables del plan de pruebas

1. Plan de pruebas aprobado (este documento).
2. Checklist de ejecucion por caso (Passed/Failed/Blocked).
3. Reporte de defectos con priorizacion.
4. Informe final de calidad del MVP para decision de salida.
