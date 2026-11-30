import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SERVICES_PATH = path.resolve(__dirname, '../data/services.json');

export class ServicesDAO {
  constructor(filePath = SERVICES_PATH) {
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

  async getAll() {
    return await this.#readFile();
  }

  async getById(id) {
    const services = await this.#readFile();
    return services.find((s) => s.id === id) || null;
  }

  async create(serviceData) {
    const services = await this.#readFile();
    services.push(serviceData);
    await this.#writeFile(services);
    return serviceData;
  }

  async update(id, updateData) {
    const services = await this.#readFile();
    const index = services.findIndex((s) => s.id === id);
    if (index === -1) return null;

    services[index] = { ...services[index], ...updateData };
    await this.#writeFile(services);
    return services[index];
  }

  async delete(id) {
    const services = await this.#readFile();
    const index = services.findIndex((s) => s.id === id);
    if (index === -1) return null;

    const [deletedService] = services.splice(index, 1);
    await this.#writeFile(services);
    return deletedService;
  }
}

export const servicesDAO = new ServicesDAO();
