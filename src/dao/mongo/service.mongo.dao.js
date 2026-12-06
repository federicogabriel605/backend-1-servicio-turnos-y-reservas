import { ServiceModel } from '../../models/service.model.js';

export class ServiceMongoDAO {
  async getAll(filter = {}) {
    return await ServiceModel.find(filter).lean();
  }

  // Método para consultas avanzadas con paginación, filtros y ordenamiento
  async getPaginated({ category, available, page = 1, limit = 10, sortBy = 'price', order = 'asc' }) {
    const query = {};

    // 1. Filtro por categoría (búsqueda insensible a mayúsculas/minúsculas)
    if (category) {
      query.category = { $regex: new RegExp(category, 'i') };
    }

    // 2. Filtro por disponibilidad
    if (available !== undefined) {
      query.available = available === 'true' || available === true;
    }

    // 3. Ordenamiento dinámico
    const sortOptions = {};
    sortOptions[sortBy] = order === 'desc' ? -1 : 1;

    const parsedLimit = Number(limit);
    const parsedPage = Number(page);
    const skip = (parsedPage - 1) * parsedLimit;

    // 4. Ejecución en paralelo: conteo total y documentos de la página actual
    const [totalDocs, docs] = await Promise.all([
      ServiceModel.countDocuments(query),
      ServiceModel.find(query)
        .sort(sortOptions)
        .skip(skip)
        .limit(parsedLimit)
        .lean()
    ]);

    const totalPages = Math.ceil(totalDocs / parsedLimit) || 1;

    return {
      status: 'success',
      payload: docs,
      totalDocs,
      limit: parsedLimit,
      totalPages,
      page: parsedPage,
      hasPrevPage: parsedPage > 1,
      hasNextPage: parsedPage < totalPages,
      prevPage: parsedPage > 1 ? parsedPage - 1 : null,
      nextPage: parsedPage < totalPages ? parsedPage + 1 : null
    };
  }

  async getById(id) {
    return await ServiceModel.findById(id).lean();
  }

  async create(serviceData) {
    return await ServiceModel.create(serviceData);
  }

  async update(id, updateData) {
    return await ServiceModel.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true
    }).lean();
  }

  async delete(id) {
    return await ServiceModel.findByIdAndDelete(id).lean();
  }
}

export const serviceMongoDAO = new ServiceMongoDAO();
