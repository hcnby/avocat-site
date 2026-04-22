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

// POST /api/callbacks - Request callback
router.post('/', [
  body('telephone').trim().notEmpty().withMessage('Le numéro de téléphone est requis'),
  body('nom').optional().trim(),
  body('motif').optional().trim()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { nom, telephone, motif } = req.body;
    const db = getDB();

    db.run(`INSERT INTO callbacks (nom, telephone, motif)
            VALUES (?, ?, ?)`,
      [nom || 'Anonyme', telephone, motif || 'autre'],
      function(err) {
        if (err) {
          console.error('Erreur DB:', err);
          return res.status(500).json({ error: 'Erreur lors de l\'enregistrement' });
        }

        // Send email notification
        sendCallbackEmail({ nom, telephone, motif });

        res.status(201).json({
          success: true,
          message: 'Demande de rappel enregistrée. Nous vous rappellerons sous 24h.'
        });
      }
    );
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// GET /api/callbacks - Get all callbacks (admin)
router.get('/', (req, res) => {
  const db = getDB();
  db.all('SELECT * FROM callbacks ORDER BY created_at DESC', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur base de données' });
    }
    res.json(rows);
  });
});

// PUT /api/callbacks/:id/status - Update callback status
router.put('/:id/status', (req, res) => {
  const { statut } = req.body;
  const db = getDB();

  db.run('UPDATE callbacks SET statut = ? WHERE id = ?', [statut, req.params.id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Erreur base de données' });
    }
    res.json({ success: true, message: 'Statut mis à jour' });
  });
});

// DELETE /api/callbacks/:id - Delete callback
router.delete('/:id', (req, res) => {
  const db = getDB();
  db.run('DELETE FROM callbacks WHERE id = ?', [req.params.id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Erreur base de données' });
    }
    res.json({ success: true, message: 'Rappel supprimé' });
  });
});

function sendCallbackEmail(data) {
  const motifs = {
    'urgence': 'Urgence pénale',
    'conseil': 'Conseil juridique',
    'rdv': 'Prendre rendez-vous',
    'autre': 'Autre'
  };

  const mailOptions = {
    from: process.env.SMTP_FROM,
    to: process.env.LAWYER_EMAIL,
    subject: `Nouvelle demande de rappel - ${data.nom || 'Anonyme'}`,
    html: `
      <h2>📞 Demande de rappel rapide</h2>
      <p><strong>Nom:</strong> ${data.nom || 'Anonyme'}</p>
      <p><strong>Téléphone:</strong> ${data.telephone}</p>
      <p><strong>Motif:</strong> ${motifs[data.motif] || data.motif}</p>
      <hr>
      <p><small>Demande reçue le ${new Date().toLocaleString('fr-FR')}</small></p>
      <p style="color: #dc2626;"><strong>⚠️ À rappeler sous 24h (jours ouvrés)</strong></p>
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
