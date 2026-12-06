import { Schema, model } from 'mongoose';

const bookingSchema = new Schema(
  {
    customerName: { type: String, required: true },
    email: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled'],
      default: 'pending'
    },
    services: [
      {
        _id: false,
        service: {
          type: Schema.Types.ObjectId,
          ref: 'Service', // Debe coincidir con el nombre del modelo de servicios
          required: true
        },
        quantity: { type: Number, default: 1 }
      }
    ]
  },
  { timestamps: true }
);

export const BookingModel = model('Booking', bookingSchema);
