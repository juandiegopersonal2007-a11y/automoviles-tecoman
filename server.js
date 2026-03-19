const express = require('express');
const path = require('path');
const fs = require('fs');
const session = require('express-session');
const { v4: uuidv4 } = require('uuid');
const { ADMIN_CONFIG } = require('./config');

const app = express();
const PORT = process.env.PORT || 3001;

const DATA_DIR = path.join(__dirname, 'data');
const CARS_FILE = path.join(DATA_DIR, 'cars.json');
const HELP_FILE = path.join(DATA_DIR, 'helpRequests.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR);
}

function readJson(filePath, defaultValue) {
  try {
    if (!fs.existsSync(filePath)) {
      return defaultValue;
    }
    const content = fs.readFileSync(filePath, 'utf8');
    if (!content.trim()) {
      return defaultValue;
    }
    return JSON.parse(content);
  } catch {
    return defaultValue;
  }
}

function writeJson(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

function seedCarsIfNeeded() {
  const existing = readJson(CARS_FILE, null);
  if (existing && Array.isArray(existing) && existing.length > 0) {
    return;
  }

  const defaultCars = [
    {
      id: uuidv4(),
      title: 'Toyota Corolla 2020',
      price: 320000,
      priceLabel: '$320,000 MXN',
      description:
        'Automático, 45,000 km, excelente estado, aire acondicionado, cámara de reversa, Bluetooth.',
      fuel: 'Híbrido',
      transmission: 'Automático',
      mileage: 45000,
      category: 'Sedán',
      images: [
        'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1074&q=80',
        'https://images.unsplash.com/photo-1570129476760-b0a4b1a74460?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80'
      ]
    },
    {
      id: uuidv4(),
      title: 'Nissan Sentra 2019',
      price: 280000,
      priceLabel: '$280,000 MXN',
      description:
        'Estándar, 60,000 km, único dueño, sistema de audio premium, bolsas de aire, alerta de colisión.',
      fuel: 'Gasolina',
      transmission: 'Estándar',
      mileage: 60000,
      category: 'Sedán',
      images: [
        'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&auto=format&fit=crop&w=1074&q=80',
        'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1200&q=80'
      ]
    },
    {
      id: uuidv4(),
      title: 'Honda CR-V 2021',
      price: 450000,
      priceLabel: '$450,000 MXN',
      description:
        'Automático, 30,000 km, asientos de piel, control de crucero, sensores de estacionamiento, pantalla táctil.',
      fuel: 'Gasolina',
      transmission: 'Automático',
      mileage: 30000,
      category: 'SUV',
      images: [
        'https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1125&q=80',
        'https://images.unsplash.com/photo-1549921296-3c1982ee9b6a?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80'
      ]
    }
  ];

  writeJson(CARS_FILE, defaultCars);
}

function seedHelpIfNeeded() {
  const existing = readJson(HELP_FILE, null);
  if (!existing) {
    writeJson(HELP_FILE, []);
  }
}

seedCarsIfNeeded();
seedHelpIfNeeded();

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(
  session({
    secret: 'cambia-este-secreto',
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 3600000
    }
  })
);

app.use(express.static(path.join(__dirname)));

function requireAuth(req, res, next) {
  if (req.session && req.session.isAdmin) {
    next();
  } else {
    res.status(401).json({ message: 'No autorizado' });
  }
}

app.post('/api/admin/login', (req, res) => {
  const { id, password } = req.body || {};

  if (id === ADMIN_CONFIG.id && password === ADMIN_CONFIG.password) {
    req.session.isAdmin = true;
    req.session.loginTime = Date.now();
    res.json({ success: true });
  } else {
    res.status(401).json({ success: false, message: 'Credenciales inválidas' });
  }
});

app.post('/api/admin/logout', (req, res) => {
  if (req.session) {
    req.session.destroy(() => {
      res.json({ success: true });
    });
  } else {
    res.json({ success: true });
  }
});

app.get('/api/admin/session', (req, res) => {
  const loggedIn = !!(req.session && req.session.isAdmin);
  res.json({ loggedIn });
});

app.get('/api/cars', (req, res) => {
  const cars = readJson(CARS_FILE, []);
  res.json(cars);
});

app.post('/api/cars', requireAuth, (req, res) => {
  const cars = readJson(CARS_FILE, []);
  const payload = req.body || {};
  const newCar = {
    id: uuidv4(),
    title: payload.title || 'Nuevo vehículo',
    price: Number(payload.price) || 0,
    priceLabel: payload.priceLabel || '',
    description: payload.description || '',
    fuel: payload.fuel || '',
    transmission: payload.transmission || '',
    mileage: Number(payload.mileage) || 0,
    category: payload.category || '',
    images: Array.isArray(payload.images) ? payload.images : []
  };
  cars.push(newCar);
  writeJson(CARS_FILE, cars);
  res.status(201).json(newCar);
});

app.put('/api/cars/:id', requireAuth, (req, res) => {
  const cars = readJson(CARS_FILE, []);
  const index = cars.findIndex(c => c.id === req.params.id);
  if (index === -1) {
    res.status(404).json({ message: 'Vehículo no encontrado' });
    return;
  }
  const payload = req.body || {};
  const existing = cars[index];
  const updated = {
    ...existing,
    ...payload,
    id: existing.id
  };
  cars[index] = updated;
  writeJson(CARS_FILE, cars);
  res.json(updated);
});

app.delete('/api/cars/:id', requireAuth, (req, res) => {
  const cars = readJson(CARS_FILE, []);
  const filtered = cars.filter(c => c.id !== req.params.id);
  if (filtered.length === cars.length) {
    res.status(404).json({ message: 'Vehículo no encontrado' });
    return;
  }
  writeJson(CARS_FILE, filtered);
  res.json({ success: true });
});

app.post('/api/help', (req, res) => {
  const { name, email, phone, message } = req.body || {};
  if (!name || !email || !phone || !message) {
    res.status(400).json({ message: 'Datos incompletos' });
    return;
  }
  const helpRequests = readJson(HELP_FILE, []);
  const newItem = {
    id: uuidv4(),
    name,
    email,
    phone,
    message,
    createdAt: new Date().toISOString()
  };
  helpRequests.push(newItem);
  writeJson(HELP_FILE, helpRequests);
  res.status(201).json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
