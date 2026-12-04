import { Schema, model } from 'mongoose';

const serviceSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'El nombre del servicio es obligatorio'],
      trim: true
    },
    description: {
      type: String,
      trim: true,
      default: ''
    },
    category: {
      type: String,
      required: [true, 'La categoría es obligatoria'],
      trim: true
    },
    price: {
      type: Number,
      required: [true, 'El precio es obligatorio'],
      min: [0, 'El precio no puede ser negativo']
    },
    duration: {
      type: Number, // duración en minutos
      required: [true, 'La duración es obligatoria'],
      min: [1, 'La duración mínima es de 1 minuto']
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

export const ServiceModel = model('Service', serviceSchema);
