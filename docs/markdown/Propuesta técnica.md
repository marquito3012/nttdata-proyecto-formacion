# 🏗️ Propuesta Técnica: Sistema "FleetFlow"

**Proyecto:** Gestión de Flotas de Última Milla  
**Documento:** Arquitectura y Decisiones Tecnológicas  
**Versión:** 1.0  

---

## 1. Arquitectura Lógica
Se propone una arquitectura de **N-Capas con enfoque Modular**, diseñada para separar las responsabilidades y permitir un escalado independiente de los servicios de tracking.

* **Capa de Presentación (Frontend):**
    * **Admin Dashboard (Web):** Interfaz reactiva para la gestión de rutas y visualización de mapas.
    * **Driver App (Mobile):** Aplicación optimizada para consumo de batería y uso de sensores (GPS/Cámara).
* **Capa de Aplicación (Backend API):**
    * **RESTful API:** Punto de entrada para operaciones CRUD (usuarios, pedidos, furgonetas).
    * **Real-time Gateway:** Servidor de WebSockets para la comunicación bidireccional de coordenadas.
* **Capa de Datos:**
    * **Base de Datos Relacional:** Persistencia de negocio.
    * **Capa de Caché/Mensajería:** Manejo de estados volátiles (ubicaciones actuales).

---

## 2. Componentes y Módulos Principales

1.  **Módulo de Identidad (Auth Service):** Gestión de sesiones mediante **JWT (JSON Web Tokens)** y RBAC (Control de Acceso Basado en Roles).
2.  **Motor de Despacho (Dispatch Engine):** Lógica para la creación de rutas, asignación de pedidos a conductores y ordenación de paradas.
3.  **Servicio de Telemetría (Tracking System):** Procesamiento masivo de coordenadas GPS, cálculo de distancias y tiempos estimados de llegada (ETA).
4.  **Gestor de Evidencias (Evidence Vault):** Módulo encargado del procesamiento de imágenes (firmas/fotos) y su almacenamiento seguro en la nube.

---

## 3. Flujo de Datos (Ejemplo: Actualización de Entrega)
1.  **Evento:** El conductor pulsa "Entregar" y firma en la App.
2.  **Transporte:** La App envía un payload JSON (ID pedido, coordenadas, imagen base64) vía HTTPS.
3.  **Procesamiento:** El Backend guarda la imagen en un almacenamiento de objetos (S3), actualiza el estado en la base de datos y registra el timestamp.
4.  **Notificación:** El sistema emite un evento vía **WebSockets** al Dashboard del Gestor.
5.  **Refresco:** El mapa del administrador se actualiza visualmente sin necesidad de recargar la página.

---

## 4. Decisiones Tecnológicas Justificadas

| Tecnología | Elección | Justificación |
| :--- | :--- | :--- |
| **Lenguaje Backend** | **Node.js (TypeScript)** | Ideal para I/O intensivo y manejo de múltiples conexiones concurrentes (GPS). |
| **Framework Web** | **React.js** | Gran ecosistema de librerías para mapas (Leaflet/Google Maps) y alta velocidad de desarrollo. |
| **Desarrollo Móvil** | **React Native** | Permite compartir lógica con la web y acceder nativamente al GPS/Cámara en iOS y Android. |
| **Base de Datos** | **PostgreSQL + PostGIS** | Proporciona capacidades de consulta geográfica profesional (cálculo de radios y rutas). |
| **Comunicación RT** | **Socket.io** | Gestión robusta de WebSockets con reconexión automática en zonas de baja cobertura. |

---

## 5. Modelo de Despliegue Simplificado
Se opta por una estrategia de **Contenerización** para facilitar la portabilidad:

* **Contenedores:** Docker para empaquetar el API, el Worker de tracking y la Base de Datos.
* **Orquestación:** Docker Compose (entorno dev) / Cloud gestionado (entorno prod).
* **Almacenamiento:** Servicio de almacenamiento de objetos (AWS S3 o similar) para fotos de entregas.
* **CI/CD:** Pipeline automatizado para ejecución de tests y despliegue continuo tras cada commit.

---

## 6. Riesgos Técnicos y Mitigación

| Riesgo Técnico | Impacto | Estrategia de Mitigación |
| :--- | :--- | :--- |
| **Pérdida de datos en zonas sin señal** | Alto | Implementar **Local Storage** en la app móvil para encolar acciones y enviarlas al recuperar conexión. |
| **Alto consumo de batería (GPS)** | Medio | Uso de algoritmos de "Lazy Tracking": enviar ubicación solo cuando el dispositivo detecte movimiento significativo. |
| **Costes elevados de API de Mapas** | Medio | Implementar *caching* de geocodificación y limitar las llamadas a servicios de pago (Google/Mapbox). |
| **Seguridad de datos sensibles** | Alto | Cifrado de datos en reposo y cumplimiento de RGPD para la geolocalización de empleados. |