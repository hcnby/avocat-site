const express = require('express');
const { body, validationResult } = require('express-validator');
const router = express.Router();

// Twilio configuration (à activer avec vos credentials)
let twilioClient = null;

try {
  if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
    const twilio = require('twilio');
    twilioClient = twilio(
      process.env.TWILIO_ACCOUNT_SID,
      process.env.TWILIO_AUTH_TOKEN
    );
  }
} catch (error) {
  console.log('Twilio non configuré - mode simulation activé');
}

// POST /api/sms/send - Send SMS notification
router.post('/send', [
  body('phone').trim().notEmpty().withMessage('Le numéro de téléphone est requis'),
  body('message').trim().notEmpty().withMessage('Le message est requis'),
  body('type').optional().trim()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { phone, message, type } = req.body;

    if (twilioClient) {
      // Real SMS via Twilio
      const sms = await twilioClient.messages.create({
        body: message,
        from: process.env.TWILIO_PHONE_NUMBER || '+33756789012',
        to: phone
      });

      res.json({
        success: true,
        message: 'SMS envoyé avec succès',
        sid: sms.sid
      });
    } else {
      // Simulation mode
      console.log(`[SMS SIMULATION] Vers: ${phone} | Message: ${message}`);

      res.json({
        success: true,
        message: 'SMS simulé envoyé (mode démo)',
        simulation: true
      });
    }
  } catch (error) {
    console.error('Erreur envoi SMS:', error);
    res.status(500).json({ error: 'Erreur lors de l\'envoi du SMS' });
  }
});

// POST /api/sms/appointment-reminder - Send appointment reminder
router.post('/appointment-reminder', [
  body('phone').trim().notEmpty().withMessage('Le numéro de téléphone est requis'),
  body('nom').trim().notEmpty().withMessage('Le nom est requis'),
  body('date').trim().notEmpty().withMessage('La date est requise'),
  body('heure').trim().notEmpty().withMessage('L\'heure est requise')
], async (req, res) => {
  try {
    const { phone, nom, date, heure } = req.body;

    const message = `Cabinet Maître BENSACI - Rappel de rendez-vous:
Bonjour ${nom}, votre rendez-vous est prévu le ${date} à ${heure}.
En cas d'empêchement, merci de nous prévenir.
Urgence: 06 XX XX XX XX`;

    if (twilioClient) {
      const sms = await twilioClient.messages.create({
        body: message,
        from: process.env.TWILIO_PHONE_NUMBER || '+33756789012',
        to: phone
      });

      res.json({
        success: true,
        message: 'Rappel SMS envoyé',
        sid: sms.sid
      });
    } else {
      console.log(`[SMS RAPPEL SIMULATION] Vers: ${phone}`);
      console.log(message);

      res.json({
        success: true,
        message: 'Rappel SMS simulé envoyé (mode démo)',
        simulation: true
      });
    }
  } catch (error) {
    console.error('Erreur envoi rappel SMS:', error);
    res.status(500).json({ error: 'Erreur lors de l\'envoi du rappel' });
  }
});

// POST /api/sms/callback-confirm - Send callback confirmation
router.post('/callback-confirm', [
  body('phone').trim().notEmpty().withMessage('Le numéro de téléphone est requis'),
  body('nom').trim().notEmpty().withMessage('Le nom est requis')
], async (req, res) => {
  try {
    const { phone, nom } = req.body;

    const message = `Cabinet Maître BENSACI - Demande de rappel
Bonjour ${nom}, nous avons bien reçu votre demande de rappel.
Nous vous contacterons sous 24h ouvrées.
Urgence pénale: 06 XX XX XX XX (appel direct)`;

    if (twilioClient) {
      const sms = await twilioClient.messages.create({
        body: message,
        from: process.env.TWILIO_PHONE_NUMBER || '+33756789012',
        to: phone
      });

      res.json({
        success: true,
        message: 'Confirmation SMS envoyée',
        sid: sms.sid
      });
    } else {
      console.log(`[SMS CONFIRMATION SIMULATION] Vers: ${phone}`);
      console.log(message);

      res.json({
        success: true,
        message: 'Confirmation SMS simulée (mode démo)',
        simulation: true
      });
    }
  } catch (error) {
    console.error('Erreur envoi confirmation SMS:', error);
    res.status(500).json({ error: 'Erreur lors de l\'envoi de la confirmation' });
  }
});

module.exports = router;
