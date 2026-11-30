import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BOOKINGS_PATH = path.resolve(__dirname, '../data/bookings.json');

export class BookingsDAO {
  constructor(filePath = BOOKINGS_PATH) {
    this.path = filePath;
  }

  async #readFile() {
    try {
      const data = await fs.readFile(this.path, 'utf-8');
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  async #writeFile(data) {
    await fs.writeFile(this.path, JSON.stringify(data, null, 2), 'utf-8');
  }

  async getById(id) {
    const bookings = await this.#readFile();
    return bookings.find((b) => b.id === id) || null;
  }

  async create(bookingData) {
    const bookings = await this.#readFile();
    bookings.push(bookingData);
    await this.#writeFile(bookings);
    return bookingData;
  }

  async update(id, updateData) {
    const bookings = await this.#readFile();
    const index = bookings.findIndex((b) => b.id === id);
    if (index === -1) return null;

    bookings[index] = { ...bookings[index], ...updateData };
    await this.#writeFile(bookings);
    return bookings[index];
  }
}

export const bookingsDAO = new BookingsDAO();
