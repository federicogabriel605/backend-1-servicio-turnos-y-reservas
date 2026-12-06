import { createServer } from 'http';
import { Server } from 'socket.io';
import app from './app.js';
import { config } from './config/env.config.js';
import { connectDB } from './config/db.config.js';
import { servicesService } from './services/services.service.js';

connectDB();

const httpServer = createServer(app);
const io = new Server(httpServer);

io.on('connection', (socket) => {
  console.log(`Cliente socket conectado: ${socket.id}`);

  socket.on('service:create', async (serviceData) => {
    try {
      await servicesService.createService(serviceData);
      
      const result = await servicesService.getAllServices();
      // Extraemos el array de payload para emitir la lista limpia
      const updatedServices = Array.isArray(result) ? result : (result?.payload || []);

      io.emit('services:updated', updatedServices);
    } catch (error) {
      socket.emit('service:error', { message: error.message });
    }
  });
});

httpServer.listen(config.PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${config.PORT}`);
});
