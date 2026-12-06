import { Router } from 'express';
import { renderServicesView, renderBookingsView } from '../controllers/views.controller.js';

const router = Router();

router.get('/services', renderServicesView);
router.get('/bookings', renderBookingsView);
router.get('/availability', renderBookingsView); // Soporte para ambos nombres de la consigna

export default router;
