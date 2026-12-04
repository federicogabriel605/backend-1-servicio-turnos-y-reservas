import { Schema, model } from 'mongoose';

const appointmentSchema = new Schema(
  {
    service: {
      type: Schema.Types.ObjectId,
      ref: 'Service',
      required: [true, 'El ID del servicio es obligatorio']
    },
    clientName: {
      type: String,
      required: [true, 'El nombre del cliente es obligatorio'],
      trim: true
    },
    clientEmail: {
      type: String,
      required: [true, 'El correo del cliente es obligatorio'],
      trim: true,
      lowercase: true,
      match: [/.+\@.+\..+/, 'Por favor ingresá un correo válido']
    },
    clientPhone: {
      type: String,
      trim: true,
      default: ''
    },
    date: {
      type: Date,
      required: [true, 'La fecha y hora del turno son obligatorias']
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'completed'],
      default: 'pending'
    }
  },
  {
    timestamps: true
  }
);

export const AppointmentModel = model('Appointment', appointmentSchema);
