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

    // Obtenemos los valores de los inputs
    const newService = {
      name: document.getElementById('name').value.trim(),
      description: document.getElementById('description').value.trim(),
      category: document.getElementById('category').value.trim(),
      price: Number(document.getElementById('price').value),
      duration: Number(document.getElementById('duration').value),
      isActive: true
    };

    console.log('Enviando servicio al servidor:', newService);

    // Emitimos el evento hacia el servidor
    socket.emit('service:create', newService);

    // Limpiamos los campos del formulario
    createServiceForm.reset();
  });
}

// Escuchamos la actualización emitida por el servidor
socket.on('services:updated', (services) => {
  console.log('Servicios recibidos desde el servidor:', services);
  if (!servicesList) return;

  // Redibujamos las tarjetas en tiempo real
  servicesList.innerHTML = '';
  services.forEach((s) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.id = `service-${s._id}`;
    card.innerHTML = `
      <h3>${s.name}</h3>
      <p><strong>Descripción:</strong> ${s.description || 'Sin descripción'}</p>
      <p><strong>Categoría:</strong> ${s.category}</p>
      <p><strong>Precio:</strong> $${s.price}</p>
      <p><strong>Duración:</strong> ${s.duration} min</p>
      <p><strong>Disponibilidad:</strong> ${s.isActive ? 'Disponible' : 'No disponible'}</p>
    `;
    servicesList.appendChild(card);
  });
});

// Por si el servidor rechaza la creación
socket.on('service:error', (error) => {
  alert('Error al crear el servicio: ' + (error.message || 'Error desconocido'));
});
