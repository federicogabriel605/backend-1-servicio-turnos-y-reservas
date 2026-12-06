import { Router } from 'express';
import { renderServicesView, renderBookingsView } from '../controllers/views.controller.js';

const router = Router();

// Responde a: GET http://localhost:8081/views/services
router.get('/services', renderServicesView);

// Responde a: GET http://localhost:8081/views/bookings
router.get('/bookings', renderBookingsView);

// Opcional: ruta raíz de vistas
router.get('/', (req, res) => {
  res.redirect('/views/services');
});

export default router;
