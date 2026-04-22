require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const appointmentRoutes = require('./routes/appointments');
const paymentRoutes = require('./routes/payment');
const callbackRoutes = require('./routes/callbacks');
const smsRoutes = require('./routes/sms');
const blogRoutes = require('./routes/blog');
const { initDB } = require('./db/database');

const app = express();
const PORT = parseInt(process.env.PORT, 10) || 3100;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api/appointments', appointmentRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/callbacks', callbackRoutes);
app.use('/api/sms', smsRoutes);
app.use('/api/blog', blogRoutes);
app.get('/api/public-config', (req, res) => {
  res.json({
    calendlyUrl: process.env.CALENDLY_URL || ''
  });
});

// Serve frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

// Payment success/cancel pages
app.get('/payment-success', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/payment-cancel', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

function startServer(port, attemptsLeft = 10) {
  const server = app.listen(port, () => {
    console.log(`Serveur demarre sur http://127.0.0.1:${port}`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE' && attemptsLeft > 0) {
      console.warn(`Port ${port} deja utilise, tentative sur ${port + 1}...`);
      startServer(port + 1, attemptsLeft - 1);
      return;
    }

    console.error('Erreur demarrage serveur:', err);
    process.exit(1);
  });
}

initDB().then(() => {
  startServer(PORT);
}).catch((err) => {
  console.error('Erreur base de donnees:', err);
  process.exit(1);
});
