import { ServiceModel } from '../../models/service.model.js';

export class ServiceMongoDAO {
  async getAll(filter = {}) {
    return await ServiceModel.find(filter).lean();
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
