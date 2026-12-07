 Sistema de Gestión de Turnos y Reservas - Barbería
Descripción del proyecto
Sistema backend profesional para la administración de servicios y reservas de una barbería.

El proyecto cuenta con una arquitectura organizada en capas aplicando patrones DAO y Repository, persistencia en la nube mediante MongoDB Atlas y Mongoose, validación de esquemas con Zod, consultas avanzadas (paginación, filtros y ordenamiento con mongoose-paginate-v2), relaciones con populate, vistas renderizadas con Handlebars y comunicación en tiempo real mediante WebSockets (Socket.io).

Arquitectura en Capas
El flujo de información y responsabilidades dentro de la aplicación sigue el siguiente esquema:

Cliente / Vista / Postman -> Router -> Controller -> Service -> Repository -> DAO (Mongoose Model) -> MongoDB Atlas

Responsabilidades por Capa:
Router (src/routes/): Define los endpoints HTTP y rutas de vistas, vinculando cada una con su controlador o middleware de validación correspondiente.
Controller (src/controllers/): Recibe las solicitudes HTTP (req), extrae parámetros (params, query, body), delega la ejecución al Service y responde con el código HTTP y formato JSON adecuado (res).
Service (src/services/): Contiene la lógica y reglas del negocio (validaciones, cálculos, manejo de estados). No conoce la existencia de objetos req ni res.
Repository (src/repositories/): Abstrae el acceso a los datos comunicando los servicios con los DAOs.
DAO (src/dao/): Encargado exclusivo de la persistencia y de las operaciones directas contra la base de datos MongoDB.


Estructura del Proyecto

```text
src/
  config/
    env.config.js
    db.config.js
  controllers/
    services.controller.js
    bookings.controller.js
    views.controller.js
  services/
    services.service.js
    bookings.service.js
  repositories/
    services.repository.js
    bookings.repository.js
  dao/
    service.mongo.dao.js
    booking.mongo.dao.js
    models/
      service.model.js
      booking.model.js
  routes/
    services.router.js
    bookings.router.js
    views.router.js
  views/
    layouts/
      main.handlebars
    services.handlebars
    bookings.handlebars
  public/
    js/
      socket.js
    css/
      styles.css
  sockets/
    socket.js
  middlewares/
    validate.middleware.js
  schemas/
    service.schema.js
    booking.schema.js
  app.js
  server.js
.env.example
.gitignore
package.json
README.md

Endpoints de la API REST
Servicios (/api/services)
GET /api/services: Listado con soporte de paginación (page, limit), filtros (category, available) y ordenamiento (sortBy, order). Devuelve formato estandarizado con metadatos (totalPages, hasPrevPage, hasNextPage, etc.).
GET /api/services/:sid: Detalle de un servicio por su ID (_id).
POST /api/services: Crea un nuevo servicio (validado mediante esquema Zod).
PUT /api/services/:sid: Actualiza los datos de un servicio existente.
DELETE /api/services/:sid: Elimina un servicio por su ID.
Reservas (/api/bookings)
GET /api/bookings: Lista todas las reservas aplicando populate sobre los servicios vinculados.
GET /api/bookings/:bid: Detalle de una reserva puntual por ID con servicios populados.
POST /api/bookings: Crea una nueva reserva vinculando servicios existentes mediante sus ObjectId de MongoDB.
Vistas Web (/views)
GET /views/services: Formulario de alta y listado de servicios sincronizado en tiempo real con WebSockets (Socket.io).
GET /views/bookings: Listado de reservas activas con la información populada de cada servicio.
Tecnologías Utilizadas
Node.js (v24 con ESM)
Express.js
MongoDB Atlas & Mongoose (mongoose-paginate-v2)
Handlebars
Socket.io
Zod
dotenv
Instalación y Ejecución
Clonar el repositorio: git clone URL_DEL_REPOSITORIO cd CARPETA_DEL_PROYECTO

Instalar dependencias: npm install

Configurar variables de entorno: Crear un archivo .env en la raíz del proyecto tomando como base .env.example: PORT=8081 MONGO_URI=mongodb+srv://<usuario>:<password>@cluster.mongodb.net/barberia?retryWrites=true&w=majority NODE_ENV=development

Ejecutar la aplicación:

Modo desarrollo
npm run dev

Modo producción
npm start

Autor
Proyecto desarrollado por Federico Gabriel como parte de la formación en Programación Backend I en Coderhouse.