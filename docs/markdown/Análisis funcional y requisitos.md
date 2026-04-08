# Documento de Análisis Funcional y Requisitos: Proyecto "FleetFlow"

**Versión:** 1.0  
**Fecha:** 8 de abril de 2026  
**Estado:** Borrador Inicial  
**Responsable:** Analista Funcional Senior  

---

## 1. Resumen Ejecutivo
El presente documento detalla las especificaciones funcionales para el desarrollo del sistema **FleetFlow**, una solución integral diseñada para optimizar la gestión de flotas de última milla. El proyecto surge de la necesidad de sustituir procesos manuales (principalmente coordinaciones vía WhatsApp) por una plataforma digital que centralice la comunicación, el seguimiento y el control de entregas en tiempo real.

## 2. Objetivos del Proyecto
* **Centralizar la gestión de rutas:** Eliminar la fragmentación de información en canales de mensajería informal.
* **Visibilidad en tiempo real:** Monitorizar la ubicación exacta de la flota y el progreso de los repartos.
* **Optimizar la eficiencia operativa:** Reducir tiempos muertos y mejorar la asignación de tareas oficina-conductor.
* **Garantizar la trazabilidad:** Registrar evidencias digitales de cada entrega para reducir reclamaciones.

## 3. Actores del Sistema

| Actor | Descripción |
| :--- | :--- |
| **Gestor de Flota (Admin)** | Personal de oficina. Crea rutas, asigna paquetes a conductores y supervisa el panel de control global. |
| **Conductor** | Usuario en ruta. Utiliza la app móvil para consultar su hoja de ruta, navegar y registrar estados de entrega. |
| **Sistema (Backend/API)** | Componente central que procesa datos, calcula rutas, almacena el histórico y gestiona las notificaciones. |

## 4. Alcance del Proyecto

### Incluido en el alcance (MVP):
* **Panel Web de Administración:** Gestión de base de datos de conductores, vehículos y pedidos.
* **App Móvil para Conductores:** Recepción de rutas, geolocalización en segundo plano y gestión de entregas.
* **Módulo de Estados:** Flujo de pedido (Pendiente -> En tránsito -> Entregado / Incidencia).
* **Mapa en Tiempo Real:** Visualización centralizada de la ubicación de todos los conductores activos.

### Fuera del alcance:
* Integración con software de contabilidad o facturación externa.
* Módulo de gestión de mantenimiento mecánico de vehículos.
* Portal de seguimiento o notificaciones SMS para el cliente final.

---

## 5. Requisitos Funcionales (RF)

### Gestión de Operaciones
* **RF-01:** El sistema permitirá al Gestor importar archivos (CSV/Excel) con la lista de entregas diarias.
* **RF-02:** El Gestor podrá asignar rutas completas o paquetes individuales a un conductor mediante "drag & drop" o selección manual.
* **RF-03:** El sistema permitirá la actualización de estados de entrega por parte del conductor, sincronizándose instantáneamente con el panel web.

### Seguimiento y Geolocalización
* **RF-04:** La app móvil capturará las coordenadas GPS del conductor cada 60 segundos (configurable) mientras haya una ruta activa.
* **RF-05:** El panel de administración mostrará sobre un mapa (API de mapas) la posición y el rastro de la ruta de cada furgoneta.

### Evidencia de Entrega
* **RF-06:** La app permitirá adjuntar una firma digital en pantalla o una fotografía del paquete entregado en el domicilio.
* **RF-07:** En caso de entrega fallida, el conductor deberá categorizar el motivo (ej. "Cliente ausente", "Dirección errónea") antes de cerrar la tarea.

---

## 6. Requisitos No Funcionales (RNF)
* **RNF-01 (Disponibilidad):** El sistema debe garantizar un uptime del 99.5% durante la ventana operativa (06:00 a 22:00).
* **RNF-02 (Usabilidad):** La interfaz móvil debe priorizar elementos táctiles grandes y alto contraste para su uso en exteriores.
* **RNF-03 (Seguridad):** Autenticación obligatoria mediante JWT y cifrado de datos en tránsito vía HTTPS/TLS 1.3.
* **RNF-04 (Rendimiento):** El panel de control debe soportar la visualización simultánea de hasta 50 vehículos sin degradación de la fluidez del mapa.

## 7. Restricciones y Supuestos

### Restricciones:
* El desarrollo debe ajustarse al stack tecnológico definido para la formación de los estudiantes.
* Cumplimiento estricto de la normativa local de protección de datos (RGPD) al manejar ubicaciones de empleados.

### Supuestos:
* Los conductores cuentan con smartphones con GPS y conexión de datos estable en la zona de reparto.
* Se dispone de una clave de API de servicios de mapas (Google Maps, Mapbox o similar) con crédito suficiente.

---

## 8. Riesgos Iniciales

| Riesgo | Impacto | Estrategia de Mitigación |
| :--- | :--- | :--- |
| **Zonas sin cobertura de red** | Alto | Implementar almacenamiento local (SQLite/IndexedDB) para sincronización diferida. |
| **Consumo de batería en móviles** | Medio | Optimizar el uso del sensor GPS y permitir el ajuste de la frecuencia de envío de datos. |
| **Precisión del GPS deficiente** | Bajo | Utilizar geofencing para validar automáticamente cuando el conductor está cerca del punto de entrega. |

---

## 9. Criterios de Aceptación de Alto Nivel
1.  El Gestor puede ver en el mapa a todos los conductores activos con un desfase menor a 1 minuto.
2.  Un paquete no puede marcarse como "Entregado" si no se ha adjuntado una firma o una fotografía.
3.  El sistema genera un resumen de final de jornada con los tiempos promedio de entrega y número de incidencias.
4.  La aplicación móvil funciona correctamente incluso si se minimiza para usar apps de navegación (Google Maps/Waze).