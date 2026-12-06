import { z } from 'zod';

export const createServiceSchema = z.object({
  name: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
  description: z.string().optional(),
  price: z.number().positive('El precio debe ser un número positivo'),
  duration: z.number().int().positive('La duración debe ser un entero positivo'),
  category: z.string().min(2, 'La categoría es requerida'),
  available: z.boolean().optional()
});

export const updateServiceSchema = createServiceSchema.partial();
