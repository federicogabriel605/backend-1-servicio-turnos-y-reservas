import app from './app.js';
import { config } from './config/env.config.js';
import { connectDB } from './config/db.config.js';

// Conexión a MongoDB Atlas
connectDB();

app.listen(config.PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${config.PORT}`);
});
app.get('/', (req, res) => {
  res.send('Servidor funcionando y conectado a MongoDB Atlas');
});
