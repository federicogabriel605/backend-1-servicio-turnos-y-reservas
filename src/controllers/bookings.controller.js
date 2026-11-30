import { bookingsService } from '../services/bookings.service.js';

export const createBooking = async (req, res) => {
  try {
    const newBooking = await bookingsService.createBooking(req.body);
    return res.status(201).json({ status: 'success', data: newBooking });
  } catch (error) {
    return res.status(400).json({ status: 'error', message: error.message });
  }
};

export const getBookingById = async (req, res) => {
  try {
    const { bid } = req.params;
    const booking = await bookingsService.getBookingById(bid);

    if (!booking) {
      return res.status(404).json({ status: 'error', message: 'Reserva no encontrada' });
    }

    return res.status(200).json({ status: 'success', data: booking });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: error.message });
  }
};

export const addServiceToBooking = async (req, res) => {
  try {
    const { bid, sid } = req.params;
    const { quantity } = req.body || {};

    const updatedBooking = await bookingsService.addServiceToBooking(bid, sid, quantity);
    return res.status(200).json({ status: 'success', data: updatedBooking });
  } catch (error) {
    const status = error.statusCode || 400;
    return res.status(status).json({ status: 'error', message: error.message });
  }
};
