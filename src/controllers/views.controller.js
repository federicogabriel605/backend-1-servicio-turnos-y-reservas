import { servicesService } from '../services/services.service.js';
import { bookingsService } from '../services/bookings.service.js';

export const renderServicesView = async (req, res) => {
  try {
    const result = await servicesService.getAllServices(req.query);

    // Extraemos el array si viene paginado en result.payload o si viene directo
    const rawServices = Array.isArray(result) ? result : (result?.payload || []);

    // Aseguramos objetos planos para evitar restricciones de Handlebars
    const plainServices = rawServices.map((s) => (s && s.toObject ? s.toObject() : s));

    res.render('services', {
      title: 'Servicios',
      services: plainServices
    });
  } catch (error) {
    res.status(500).render('services', {
      title: 'Servicios',
      services: [],
      error: error.message
    });
  }
};

export const renderBookingsView = async (req, res) => {
  try {
    let bookings = [];
    if (typeof bookingsService.getAllBookings === 'function') {
      bookings = await bookingsService.getAllBookings();
    } else if (typeof bookingsService.getAll === 'function') {
      bookings = await bookingsService.getAll();
    }

    const rawBookings = Array.isArray(bookings) ? bookings : (bookings?.payload || []);
    const plainBookings = rawBookings.map((b) => (b && b.toObject ? b.toObject() : b));

    res.render('bookings', {
      title: 'Reservas',
      bookings: plainBookings
    });
  } catch (error) {
    res.status(500).render('bookings', {
      title: 'Reservas',
      bookings: [],
      error: error.message
    });
  }
};
