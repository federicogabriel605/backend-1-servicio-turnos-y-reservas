import { servicesService } from '../services/services.service.js';
import { bookingsService } from '../services/bookings.service.js';

export const renderServicesView = async (req, res) => {
  try {
    const services = await servicesService.getAllServices();
    // Aseguramos objetos planos si vienen de Mongoose
    const plainServices = Array.isArray(services)
      ? services.map((s) => (s.toObject ? s.toObject() : s))
      : [];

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
    const bookings = await bookingsService.getAllBookings
      ? await bookingsService.getAllBookings()
      : [];

    const plainBookings = Array.isArray(bookings)
      ? bookings.map((b) => (b.toObject ? b.toObject() : b))
      : [];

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
