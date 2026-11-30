import { bookingsDAO } from '../dao/bookings.dao.js';

export class BookingsRepository {
  constructor(dao = bookingsDAO) {
    this.dao = dao;
  }

  async getById(id) {
    return await this.dao.getById(id);
  }

  async create(bookingData) {
    return await this.dao.create(bookingData);
  }

  async update(id, updateData) {
    return await this.dao.update(id, updateData);
  }
}

export const bookingsRepository = new BookingsRepository();

