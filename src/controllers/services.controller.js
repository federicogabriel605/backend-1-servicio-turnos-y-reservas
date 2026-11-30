import { servicesService } from '../services/services.service.js';

export const getServices = async (req, res) => {
  try {
    const services = await servicesService.getServices(req.query);
    return res.status(200).json({ status: 'success', data: services });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: error.message });
  }
};

export const getServiceById = async (req, res) => {
  try {
    const { sid } = req.params;
    const service = await servicesService.getServiceById(sid);

    if (!service) {
      return res.status(404).json({ status: 'error', message: 'Servicio no encontrado' });
    }

    return res.status(200).json({ status: 'success', data: service });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: error.message });
  }
};

export const createService = async (req, res) => {
  try {
    const newService = await servicesService.createService(req.body);
    return res.status(201).json({ status: 'success', data: newService });
  } catch (error) {
    return res.status(400).json({ status: 'error', message: error.message });
  }
};

export const updateService = async (req, res) => {
  try {
    const { sid } = req.params;
    const updatedService = await servicesService.updateService(sid, req.body);

    if (!updatedService) {
      return res.status(404).json({ status: 'error', message: 'Servicio no encontrado' });
    }

    return res.status(200).json({ status: 'success', data: updatedService });
  } catch (error) {
    return res.status(400).json({ status: 'error', message: error.message });
  }
};

export const deleteService = async (req, res) => {
  try {
    const { sid } = req.params;
    const deletedService = await servicesService.deleteService(sid);

    if (!deletedService) {
      return res.status(404).json({ status: 'error', message: 'Servicio no encontrado' });
    }

    return res.status(200).json({ status: 'success', message: 'Servicio eliminado correctamente' });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: error.message });
  }
};
