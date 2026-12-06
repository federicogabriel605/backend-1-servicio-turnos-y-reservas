import { z } from 'zod';

export const createBookingSchema = z.object({
  customerName: z.string().min(3, 'Nombre requerido'),
  email: z.string().email('Email inválido'),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Formato de fecha inválido (YYYY-MM-DD)'),
  time: z.string().regex(/^\d{2}:\d{2}$/, 'Formato de hora inválido (HH:MM)'),
  services: z.array(
    z.object({
      service: z.string().regex(/^[0-9a-fA-F]{24}$/, 'ID de servicio inválido'),
      quantity: z.number().int().min(1, 'La cantidad debe ser al menos 1')
    })
  ).min(1, 'Debe incluir al menos un servicio')
});

export const addServiceToBookingSchema = z.object({
  serviceId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'ID de servicio inválido'),
  quantity: z.number().int().min(1, 'La cantidad mínima es 1')
});
