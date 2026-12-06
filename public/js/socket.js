// Conectamos el cliente con Socket.io
const socket = io();

socket.on('connect', () => {
  console.log('Conectado al servidor WebSocket con ID:', socket.id);
});

// Capturamos el formulario y la lista en el DOM
const createServiceForm = document.getElementById('createServiceForm');
const servicesList = document.getElementById('servicesList');

if (createServiceForm) {
  createServiceForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const newService = {
      name: document.getElementById('name').value.trim(),
      description: document.getElementById('description').value.trim(),
      category: document.getElementById('category').value.trim(),
      price: Number(document.getElementById('price').value),
      duration: Number(document.getElementById('duration').value),
      available: true,
      isActive: true
    };

    console.log('Enviando servicio al servidor:', newService);

    socket.emit('service:create', newService);
    createServiceForm.reset();
  });
}

// Escuchamos la actualización emitida por el servidor
socket.on('services:updated', (data) => {
  console.log('Servicios recibidos desde el servidor:', data);
  if (!servicesList) return;

  // Manejamos si viene un array o un objeto con payload
  const services = Array.isArray(data) ? data : (data?.payload || []);

  servicesList.innerHTML = '';
  services.forEach((s) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.id = `service-${s._id || s.id}`;
    
    // Soporta tanto available como isActive
    const isAvailable = s.available !== undefined ? s.available : s.isActive;

    card.innerHTML = `
      <h3>${s.name}</h3>
      <p><strong>Descripción:</strong> ${s.description || 'Sin descripción'}</p>
      <p><strong>Categoría:</strong> ${s.category}</p>
      <p><strong>Precio:</strong> $${s.price}</p>
      <p><strong>Duración:</strong> ${s.duration} min</p>
      <p><strong>Disponibilidad:</strong> ${isAvailable ? 'Disponible' : 'No disponible'}</p>
    `;
    servicesList.appendChild(card);
  });
});

// Por si el servidor rechaza la creación
socket.on('service:error', (error) => {
  alert('Error al crear el servicio: ' + (error.message || 'Error desconocido'));
});
