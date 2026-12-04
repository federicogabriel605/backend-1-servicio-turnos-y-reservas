import { Schema, model } from 'mongoose';

const messageSchema = new Schema(
  {
    user: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

export const MessageModel = model('Message', messageSchema);
