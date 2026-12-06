import { BookingModel } from '../models/booking.model.js';

export class BookingsDAO {
  constructor(model = BookingModel) {
    this.model = model;
  }

  // Trae todas las reservas con los datos del servicio populados
  async getAll() {
    return await this.model
      .find()
      .populate('services.service')
      .lean();
  }

  // Trae la reserva por ID con los servicios asociados completos
  async getById(id) {
    return await this.model
      .findById(id)
      .populate('services.service')
      .lean();
  }

  // Crea la reserva en MongoDB con las referencias ObjectId
  async create(bookingData) {
    return await this.model.create(bookingData);
  }

  // Actualiza la reserva por ID
  async update(id, updateData) {
    return await this.model
      .findByIdAndUpdate(id, updateData, { new: true })
      .lean();
  }

  // Elimina la reserva si hiciera falta
  async delete(id) {
    return await this.model.findByIdAndDelete(id).lean();
  }
}

export const bookingsDAO = new BookingsDAO();
