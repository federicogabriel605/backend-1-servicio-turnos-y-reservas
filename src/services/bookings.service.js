import { randomUUID } from 'node:crypto';
import { bookingsRepository } from '../repositories/bookings.repository.js';
import { servicesService } from './services.service.js';

export class BookingsService {
  constructor(
    bookingRepo = bookingsRepository,
    serviceServ = servicesService
  ) {
    this.bookingRepository = bookingRepo;
    this.servicesService = serviceServ;
  }

  async createBooking(data) {
    const { clientName, clientEmail, date, time } = data;
    if (!clientName || !clientEmail || !date || !time) {
      throw new Error('Todos los campos son obligatorios: clientName, clientEmail, date, time');
    }

    const newBooking = {
      id: randomUUID(),
      clientName,
      clientEmail,
      date,
      time,
      status: 'pending',
      services: []
    };

    return await this.bookingRepository.create(newBooking);
  }

  async getBookingById(id) {
    return await this.bookingRepository.getById(id);
  }

  async addServiceToBooking(bookingId, serviceId, quantity = 1) {
    // 1. Validar existencia del servicio
    const service = await this.servicesService.getServiceById(serviceId);
    if (!service) {
      const error = new Error('Servicio no encontrado');
      error.statusCode = 404;
      throw error;
    }

    // 2. Validar existencia de la reserva
    const booking = await this.bookingRepository.getById(bookingId);
    if (!booking) {
      const error = new Error('Reserva no encontrada');
      error.statusCode = 404;
      throw error;
    }

    // 3. Regla de negocio: si el servicio ya existe, sumar quantity; si no, agregarlo
    const serviceIndex = booking.services.findIndex((s) => s.service === serviceId);
    const qtyToAdd = Number(quantity) > 0 ? Number(quantity) : 1;

    if (serviceIndex !== -1) {
      booking.services[serviceIndex].quantity += qtyToAdd;
    } else {
      booking.services.push({
        service: serviceId,
        quantity: qtyToAdd
      });
    }

    return await this.bookingRepository.update(bookingId, { services: booking.services });
  }
}

export const bookingsService = new BookingsService();
