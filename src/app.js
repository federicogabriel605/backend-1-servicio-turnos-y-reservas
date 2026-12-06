import express from 'express';
import { engine } from 'express-handlebars';
import path from 'path';
import { fileURLToPath } from 'url';

import servicesRouter from './routes/services.router.js';
import bookingsRouter from './routes/bookings.router.js';
import viewsRouter from './routes/views.router.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// 1. Configuración de Handlebars
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

// 2. Archivos estáticos (public en la raíz del proyecto)
app.use(express.static(path.join(__dirname, '../public')));

// 3. Middlewares de parseo
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 4. Rutas de vistas
app.use('/views', viewsRouter);

// 5. Rutas de API REST
app.use('/api/services', servicesRouter);
app.use('/api/bookings', bookingsRouter);

export default app;
