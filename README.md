 - Sistema de Gestión de Turnos y Reservas
Descripción del proyecto
Este proyecto consiste en el desarrollo de un sistema backend para una barbería, orientado a la gestión de sus servicios y reservas de turnos.

En esta etapa, el proyecto ha sido refactorizado implementando una arquitectura en capas con patrones DAO y Repository, separando responsabilidades para facilitar el mantenimiento, la escalabilidad y preparar el sistema para futuras migraciones de persistencia (como bases de datos NoSQL/SQL).

Arquitectura en Capas
El flujo de información y responsabilidades dentro de la aplicación sigue el siguiente esquema:

Router -> Controller -> Service -> Repository -> DAO -> Archivo JSON

Responsabilidades por Capa:
Router (src/routes/): Define los endpoints HTTP y asocia cada ruta con su respectiva función controladora.
Controller (src/controllers/): Recibe las solicitudes HTTP (req), extrae parámetros (params, query, body), delega la ejecución al Service correspondiente y responde con el estado HTTP y formato JSON adecuado (res).
Service (src/services/): Contiene la lógica y reglas de negocio de la aplicación (validaciones, asignación de identificadores, cálculo de incrementos). No conoce la existencia de req ni res.
Repository (src/repositories/): Actúa como abstracción de acceso a datos sin contener reglas de negocio, comunicando los servicios con los DAOs.
DAO - Data Access Object (src/dao/): Encargado exclusivo de la persistencia de datos (lectura y escritura en archivos JSON mediante fs/promises).

Estructura del Proyecto
src/
  config/
    env.config.js
  controllers/
    services.controller.js
    bookings.controller.js
  services/
    services.service.js
    bookings.service.js
  repositories/
    services.repository.js
    bookings.repository.js
  dao/
    services.dao.js
    bookings.dao.js
  routes/
    services.router.js
    bookings.router.js
  data/
    services.json
    bookings.json
  app.js
  server.js
.env.example
.gitignore
package.json
README.md


Endpoints de la API

Servicios (/api/services)
GET /api/services : Obtiene el listado de servicios (admite filtros por category y available).
GET /api/services/:sid : Obtiene el detalle de un servicio por su ID.
POST /api/services : Crea un nuevo servicio.
PUT /api/services/:sid : Actualiza los datos de un servicio existente.
DELETE /api/services/:sid : Elimina un servicio por su ID.
Reservas (/api/bookings)
POST /api/bookings : Crea una nueva reserva.
GET /api/bookings/:bid : Obtiene el detalle de una reserva por su ID.
POST /api/bookings/:bid/services/:sid : Agrega un servicio a una reserva. Si el servicio ya existía en la reserva, incrementa su quantity.
Tecnologías Utilizadas
Node.js
Express.js
JavaScript (ES Modules)
dotenv
FileSystem (fs/promises)
Instalación y Ejecución
Clonar el repositorio: git clone URL_DEL_REPOSITORIO cd CARPETA_DEL_PROYECTO

Instalar dependencias: npm install

Configurar variables de entorno: Crear un archivo .env en la raíz tomando como base el archivo .env.example: PORT=8080 NODE_ENV=development

Ejecutar la aplicación: npm start

Autor
Proyecto desarrollado como parte de la formación en Programación Backend 1 por Federico Gabriel - Coderhouse.