import { serviceMongoDAO } from '../dao/mongo/service.mongo.dao.js';

export class ServicesRepository {
  constructor(dao = serviceMongoDAO) {
    this.dao = dao;
  }

  async getAll() {
    return await this.dao.getAll();
  }

  async getPaginated(queryParams = {}) {
    // Si el DAO tiene implementado getPaginated, lo ejecutamos directamente
    if (typeof this.dao.getPaginated === 'function') {
      return await this.dao.getPaginated(queryParams);
    }

    // Fallback de seguridad: si el DAO solo tiene getAll(), armamos la estructura paginada
    const docs = await this.dao.getAll();
    const limit = Number(queryParams.limit) || 10;
    const page = Number(queryParams.page) || 1;
    const totalDocs = Array.isArray(docs) ? docs.length : 0;
    const totalPages = Math.ceil(totalDocs / limit) || 1;

    return {
      status: 'success',
      payload: Array.isArray(docs) ? docs.slice((page - 1) * limit, page * limit) : [],
      totalDocs,
      limit,
      totalPages,
      page,
      hasPrevPage: page > 1,
      hasNextPage: page < totalPages,
      prevPage: page > 1 ? page - 1 : null,
      nextPage: page < totalPages ? page + 1 : null
    };
  }

  async getById(id) {
    return await this.dao.getById(id);
  }

  async create(serviceData) {
    return await this.dao.create(serviceData);
  }

  async update(id, updateData) {
    return await this.dao.update(id, updateData);
  }

  async delete(id) {
    return await this.dao.delete(id);
  }
}

export const servicesRepository = new ServicesRepository();
