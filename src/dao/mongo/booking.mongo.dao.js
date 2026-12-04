import { AppointmentModel } from '../../models/appointment.model.js';

export class BookingMongoDAO {
  async getAll(filter = {}) {
    return await AppointmentModel.find(filter).populate('service').lean();
  }

  async getById(id) {
    return await AppointmentModel.findById(id).populate('service').lean();
  }

  async create(bookingData) {
    return await AppointmentModel.create(bookingData);
  }

  async update(id, updateData) {
    return await AppointmentModel.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true
    }).lean();
  }

  async delete(id) {
    return await AppointmentModel.findByIdAndDelete(id).lean();
  }
}

export const bookingMongoDAO = new BookingMongoDAO();
