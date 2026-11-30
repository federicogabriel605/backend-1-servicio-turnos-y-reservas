import { randomUUID } from 'node:crypto';
import { servicesRepository } from '../repositories/services.repository.js';

export class ServicesService {
  constructor(repository = servicesRepository) {
    this.repository = repository;
  }

  async getServices(filters = {}) {
    let services = await this.repository.getAll();
    const { category, available } = filters;

    if (category) {
      services = services.filter(
        (s) => s.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (available !== undefined) {
      const isAvailable = available === 'true' || available === true;
      services = services.filter((s) => s.available === isAvailable);
    }

    return services;
  }

  async getServiceById(id) {
    return await this.repository.getById(id);
  }

  async createService(data) {
    const { name, price, duration, category } = data;
    if (!name || price === undefined || !duration || !category) {
      throw new Error('Todos los campos son obligatorios: name, price, duration, category');
    }

    const newService = {
      id: randomUUID(),
      name,
      price: Number(price),
      duration: Number(duration),
      category,
      available: data.available !== undefined ? Boolean(data.available) : true
    };

    return await this.repository.create(newService);
  }

  async updateService(id, updateData) {
    const service = await this.repository.getById(id);
    if (!service) return null;

    const { id: _, ...safeData } = updateData;
    return await this.repository.update(id, safeData);
  }

  async deleteService(id) {
    const service = await this.repository.getById(id);
    if (!service) return null;

    return await this.repository.delete(id);
  }
}

export const servicesService = new ServicesService();
