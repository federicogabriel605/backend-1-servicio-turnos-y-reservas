import { bookingMongoDAO } from '../dao/mongo/booking.mongo.dao.js';

export class BookingsRepository {
  constructor(dao = bookingMongoDAO) {
    this.dao = dao;
  }

  async getAll(filter = {}) {
    return await this.dao.getAll(filter);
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

  async delete(id) {
    return await this.dao.delete(id);
  }
}

export const bookingsRepository = new BookingsRepository();
