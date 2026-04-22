const express = require('express');
const { body, validationResult } = require('express-validator');
const { getDB } = require('../db/database');
const nodemailer = require('nodemailer');
const router = express.Router();

// Configure email transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

// POST /api/appointments - Create new appointment
router.post('/', [
  body('nom').trim().notEmpty().withMessage('Le nom est requis'),
  body('prenom').trim().notEmpty().withMessage('Le prénom est requis'),
  body('telephone').trim().notEmpty().withMessage('Le numéro de téléphone est requis'),
  body('email').isEmail().withMessage('Email invalide'),
  body('message').optional().trim(),
  body('date_rdv').optional().trim(),
  body('heure_rdv').optional().trim()
], async (req, res) => {
  try {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { nom, prenom, telephone, email, message, date_rdv, heure_rdv } = req.body;
    const db = getDB();

    // Save to database
    const sql = `INSERT INTO appointments (nom, prenom, telephone, email, message, date_rdv, heure_rdv)
                 VALUES (?, ?, ?, ?, ?, ?, ?)`;

    db.run(sql, [nom, prenom, telephone, email, message || '', date_rdv || '', heure_rdv || ''], function(err) {
      if (err) {
        console.error('Erreur DB:', err);
        return res.status(500).json({ error: 'Erreur lors de l\'enregistrement' });
      }

      // Send email to lawyer
      sendAppointmentEmail({ nom, prenom, telephone, email, message, date_rdv, heure_rdv });

      res.status(201).json({
        success: true,
        message: 'Demande de rendez-vous envoyée avec succès',
        appointmentId: this.lastID
      });
    });

  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// GET /api/appointments - Get all appointments (for admin)
router.get('/', (req, res) => {
  const db = getDB();
  db.all('SELECT * FROM appointments ORDER BY created_at DESC', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur base de données' });
    }
    res.json(rows);
  });
});

// GET /api/appointments/:id - Get single appointment
router.get('/:id', (req, res) => {
  const db = getDB();
  db.get('SELECT * FROM appointments WHERE id = ?', [req.params.id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur base de données' });
    }
    if (!row) {
      return res.status(404).json({ error: 'Rendez-vous non trouvé' });
    }
    res.json(row);
  });
});

// PUT /api/appointments/:id/status - Update appointment status
router.put('/:id/status', (req, res) => {
  const { statut } = req.body;
  const db = getDB();

  db.run('UPDATE appointments SET statut = ? WHERE id = ?', [statut, req.params.id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Erreur base de données' });
    }
    res.json({ success: true, message: 'Statut mis à jour' });
  });
});

// DELETE /api/appointments/:id - Delete appointment
router.delete('/:id', (req, res) => {
  const db = getDB();
  db.run('DELETE FROM appointments WHERE id = ?', [req.params.id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Erreur base de données' });
    }
    res.json({ success: true, message: 'Rendez-vous supprimé' });
  });
});

function sendAppointmentEmail(data) {
  const mailOptions = {
    from: process.env.SMTP_FROM,
    to: process.env.LAWYER_EMAIL,
    subject: `Nouvelle demande de rendez-vous - ${data.nom} ${data.prenom}`,
    html: `
      <h2>Nouvelle demande de rendez-vous</h2>
      <p><strong>Nom:</strong> ${data.nom} ${data.prenom}</p>
      <p><strong>Téléphone:</strong> ${data.telephone}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      ${data.date_rdv ? `<p><strong>Date souhaitée:</strong> ${data.date_rdv}</p>` : ''}
      ${data.heure_rdv ? `<p><strong>Heure souhaitée:</strong> ${data.heure_rdv}</p>` : ''}
      ${data.message ? `<p><strong>Message:</strong><br>${data.message}</p>` : ''}
      <hr>
      <p><small>Demande reçue le ${new Date().toLocaleString('fr-FR')}</small></p>
    `
  };

  transporter.sendMail(mailOptions, (err, info) => {
    if (err) {
      console.error('Erreur envoi email:', err);
    } else {
      console.log('Email envoyé:', info.response);
    }
  });
}

module.exports = router;
