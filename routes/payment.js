const express = require('express');
const Stripe = require('stripe');
const router = express.Router();

// Initialize Stripe
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// POST /api/payment/create-checkout - Create a Stripe Checkout session
router.post('/create-checkout', async (req, res) => {
  try {
    const { amount, title, description } = req.body;

    if (!amount || amount < 1) {
      return res.status(400).json({ error: 'Montant invalide' });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{
        price_data: {
          currency: 'eur',
          product_data: {
            name: title || 'Honoraires - Cabinet d\'Avocat',
            description: description || 'Prestation de services juridiques'
          },
          unit_amount: Math.round(amount * 100), // Convert to cents
        },
        quantity: 1,
      }],
      mode: 'payment',
      success_url: `${process.env.BASE_URL || 'http://localhost:3000'}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.BASE_URL || 'http://localhost:3000'}/payment-cancel`,
      customer_email: req.body.email || null,
    });

    res.json({ sessionId: session.id, url: session.url });
  } catch (error) {
    console.error('Erreur Stripe:', error);
    res.status(500).json({ error: 'Erreur lors de la création du paiement' });
  }
});

// POST /api/payment/create-payment-intent - Create a PaymentIntent for embedded payment
router.post('/create-payment-intent', async (req, res) => {
  try {
    const { amount, title } = req.body;

    if (!amount || amount < 1) {
      return res.status(400).json({ error: 'Montant invalide' });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency: 'eur',
      description: title || 'Paiement - Cabinet d\'Avocat',
      automatic_payment_methods: { enabled: true }
    });

    res.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id
    });
  } catch (error) {
    console.error('Erreur Stripe:', error);
    res.status(500).json({ error: 'Erreur lors de la création du paiement' });
  }
});

// GET /api/payment/verify/:sessionId - Verify a payment session
router.get('/verify/:sessionId', async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.retrieve(req.params.sessionId);

    res.json({
      valid: session.status === 'complete' || session.payment_status === 'paid',
      status: session.status,
      amount: session.amount_total
    });
  } catch (error) {
    console.error('Erreur vérification:', error);
    res.status(500).json({ error: 'Erreur lors de la vérification' });
  }
});

module.exports = router;
