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

  // Alias para que tu server.js o cualquier llamado a getAllServices funcione sin errores
  async getAllServices(filters = {}) {
    return await this.getServices(filters);
  }

  async getServiceById(id) {
    return await this.repository.getById(id);
  }

  async createService(data) {
    const { name, price, duration, category } = data;
    if (!name || price === undefined || !duration || !category) {
      throw new Error('Todos los campos son obligatorios: name, price, duration, category');
    }

    // Acepta tanto 'available' como 'isActive'
    const isAvailable = data.available !== undefined 
      ? Boolean(data.available) 
      : (data.isActive !== undefined ? Boolean(data.isActive) : true);

    const newService = {
      id: randomUUID(),
      name,
      description: data.description || '',
      price: Number(price),
      duration: Number(duration),
      category,
      available: isAvailable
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
