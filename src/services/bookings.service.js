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
    const { clientName, clientEmail, clientPhone, date, time, service } = data;

    if (!clientName || !clientEmail || !date || !service) {
      throw new Error('Todos los campos son obligatorios: clientName, clientEmail, date, service');
    }

    // 1. Validar que el servicio exista en Mongo
    const existingService = await this.servicesService.getServiceById(service);
    if (!existingService) {
      const error = new Error('El servicio especificado no existe');
      error.statusCode = 404;
      throw error;
    }

    // 2. Combinar fecha y hora en un Date de JavaScript si vienen separados
    let appointmentDate;
    if (time) {
      appointmentDate = new Date(`${date}T${time}:00.000Z`);
    } else {
      appointmentDate = new Date(date);
    }

    if (isNaN(appointmentDate.getTime())) {
      throw new Error('Formato de fecha u hora inválido');
    }

    // 3. Documento compatible con appointmentSchema
    const newBooking = {
      service,
      clientName,
      clientEmail,
      clientPhone: clientPhone || '',
      date: appointmentDate,
      status: 'pending'
    };

    return await this.bookingRepository.create(newBooking);
  }

  async getBookingById(id) {
    return await this.bookingRepository.getById(id);
  }

  async addServiceToBooking(bookingId, serviceId, quantity = 1) {
    const service = await this.servicesService.getServiceById(serviceId);
    if (!service) {
      const error = new Error('Servicio no encontrado');
      error.statusCode = 404;
      throw error;
    }

    const booking = await this.bookingRepository.getById(bookingId);
    if (!booking) {
      const error = new Error('Reserva no encontrada');
      error.statusCode = 404;
      throw error;
    }

    // Si el modelo maneja un array de servicios opcional
    if (!Array.isArray(booking.services)) {
      booking.services = [];
    }

    const serviceIndex = booking.services.findIndex((s) => String(s.service) === String(serviceId));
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
