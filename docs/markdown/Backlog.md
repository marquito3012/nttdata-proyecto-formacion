# 📋 Backlog de Historias de Usuario: Proyecto "FleetFlow"

**Proyecto:** Sistema de Gestión de Flota de Última Milla  
**Estado:** Documento Inicial de Trabajo  

---

## 🏗️ Épica 1: Administración y Gestión de Datos Maestros
*Objetivo: Establecer las entidades base para la operación del sistema.*

| ID | Historia de Usuario | Prioridad | Criterios de Aceptación | Dependencias | Est. (SP) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **HU-01** | **Como** Gestor, **quiero** dar de alta a los conductores **para** poder asignarles rutas de reparto. | **Alta** | • Formulario con Nombre, DNI, Licencia y Teléfono.<br>• Validación de campos obligatorios.<br>• Listado de conductores con estado (Activo/Inactivo). | Ninguna | 3 |
| **HU-02** | **Como** Gestor, **quiero** importar un archivo CSV/Excel con las entregas **para** no cargar los datos manualmente. | **Alta** | • Botón de subida de archivos.<br>• Mapeo de campos: Dirección, Cliente, ID Pedido.<br>• Notificación de filas con errores de formato. | Ninguna | 5 |

---

## 🗺️ Épica 2: Planificación y Asignación de Trabajo
*Objetivo: Organizar la operativa diaria de los repartidores.*

| ID | Historia de Usuario | Prioridad | Criterios de Aceptación | Dependencias | Est. (SP) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **HU-03** | **Como** Gestor, **quiero** asignar pedidos a un conductor específico **para** generar su hoja de ruta diaria. | **Alta** | • Interfaz visual de asignación.<br>• Un pedido no puede estar en dos rutas simultáneas.<br>• Notificación automática al terminal del conductor. | HU-01, HU-02 | 5 |
| **HU-04** | **Como** Conductor, **quiero** ver mi lista de entregas en la app **para** conocer mi carga de trabajo y destinos. | **Alta** | • Listado ordenado de direcciones.<br>• Botón de "Iniciar Navegación" (vincula a GPS externo).<br>• Indicadores visuales de prioridad o urgencia. | HU-03 | 3 |

---

## 🛰️ Épica 3: Monitorización y Seguimiento (Real-Time)
*Objetivo: Visibilidad total de la flota en campo.*

| ID | Historia de Usuario | Prioridad | Criterios de Aceptación | Dependencias | Est. (SP) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **HU-05** | **Como** Sistema, **quiero** capturar el GPS del móvil cada 60s **para** reportar la posición del vehículo. | **Media** | • Captura en segundo plano (background).<br>• El envío se detiene si no hay ruta activa.<br>• Mecanismo de reintento si falla la red móvil. | HU-04 | 8 |
| **HU-06** | **Como** Gestor, **quiero** ver un mapa en tiempo real **para** monitorizar el progreso de toda la flota. | **Media** | • Mapa interactivo con marcadores por vehículo.<br>• Al pulsar un vehículo, ver nombre y última entrega realizada.<br>• Código de colores según estado del conductor. | HU-05 | 8 |

---

## ✅ Épica 4: Ejecución y Cierre de Entrega
*Objetivo: Registro de la actividad y evidencias del servicio.*

| ID | Historia de Usuario | Prioridad | Criterios de Aceptación | Dependencias | Est. (SP) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **HU-07** | **Como** Conductor, **quiero** cambiar el estado de un pedido **para** informar del avance en tiempo real. | **Alta** | • Estados: "Pendiente", "En tránsito", "Entregado", "Incidencia".<br>• Registro de timestamp (fecha/hora) automático. | HU-04 | 2 |
| **HU-08** | **Como** Conductor, **quiero** capturar foto o firma digital **para** tener un comprobante legal de entrega. | **Alta** | • Acceso a cámara y lienzo de firma táctil.<br>• Los archivos se vinculan al ID del pedido.<br>• Validación de que la foto no esté vacía. | HU-07 | 5 |
| **HU-09** | **Como** Conductor, **quiero** reportar incidencias detalladas **para** justificar entregas fallidas. | **Media** | • Lista desplegable de motivos (Ausente, Dirección mal, etc.).<br>• Campo de texto para observaciones adicionales.<br>• Cambio visual del pedido a estado "Incidencia". | HU-07 | 3 |

---

### 💡 Guía de Estimación (Story Points)
* **1 - 2 SP:** Tareas directas de UI o cambios menores de lógica.
* **3 - 5 SP:** Desarrollo de funcionalidades con lógica de negocio y persistencia de datos.
* **8+ SP:** Tareas de alta complejidad técnica (Geolocalización, integración de APIs de terceros, concurrencia).