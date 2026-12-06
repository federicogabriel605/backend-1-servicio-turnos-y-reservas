import { servicesRepository } from '../repositories/services.repository.js';

export class ServicesService {
  constructor(repository = servicesRepository) {
    this.repository = repository;
  }

  async getServices(queryParams = {}) {
    const {
      category,
      available,
      page = 1,
      limit = 10,
      sortBy = 'price',
      order = 'asc'
    } = queryParams;

    // Delegamos la consulta avanzada al repositorio
    return await this.repository.getPaginated({
      category,
      available,
      page: Number(page),
      limit: Number(limit),
      sortBy,
      order
    });
  }

  // Alias para compatibilidad con llamadas existentes de Socket.io o vistas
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

    const isAvailable = data.available !== undefined
      ? Boolean(data.available)
      : (data.isActive !== undefined ? Boolean(data.isActive) : true);

    const newService = {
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

    const { id: _, _id: __, ...safeData } = updateData;
    return await this.repository.update(id, safeData);
  }

  async deleteService(id) {
    const service = await this.repository.getById(id);
    if (!service) return null;

    return await this.repository.delete(id);
  }
}

export const servicesService = new ServicesService();
