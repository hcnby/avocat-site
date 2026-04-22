# Site Web - Cabinet d'Avocat

Site web professionnel pour un cabinet d'avocate avec prise de rendez-vous, paiement en ligne et gestion des clients.

## 🚀 Fonctionnalités

- **Page de présentation** : Présentation de l'avocate avec photo et domaines d'expertise
- **Vidéos intégrées** : Intégration de vidéos YouTube de présentation
- **Formulaire de rendez-vous** : Envoi par email + stockage en base de données
- **Calendrier** : Intégration Calendly pour voir les disponibilités
- **Paiement en ligne** : Stripe pour le règlement des honoraires
- **Réseaux sociaux** : Liens vers Facebook, LinkedIn, Twitter, Instagram
- **Interface d'administration** : Gestion des rendez-vous (consultation, confirmation, annulation)

## 📁 Structure du projet

```
avocat-site/
├── server.js              # Serveur Node.js/Express
├── package.json           # Dépendances
├── .env.example           # Variables d'environnement (à copier)
├── db/
│   └── database.js        # Configuration SQLite
├── routes/
│   ├── appointments.js    # Routes pour les rendez-vous
│   └── payment.js         # Routes pour le paiement Stripe
├── config/
│   └── database.js        # Config DB
└── public/
    ├── index.html         # Page d'accueil
    ├── admin.html         # Interface d'administration
    ├── css/
    │   ├── style.css      # Styles principaux
    │   └── admin.css      # Styles admin
    ├── js/
    │   ├── main.js        # JavaScript frontend
    │   └── admin.js       # JavaScript admin
    └── images/
        └── avocate.jpg    # Photo (à ajouter)
```

## 🔧 Installation

### 1. Installer Node.js

Téléchargez et installez [Node.js](https://nodejs.org/) (version LTS recommandée).

### 2. Installer les dépendances

```bash
cd avocat-site
npm install
```

### 3. Configurer l'environnement

Copiez le fichier `.env.example` et renommez-le en `.env` :

```bash
cp .env.example .env
```

Puis éditez `.env` avec vos informations :

```env
# Email (Gmail exemple)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=votre_email@gmail.com
SMTP_PASS=votre_mot_de_passe_application
SMTP_FROM=votre_email@gmail.com
LAWYER_EMAIL=avocate@exemple.com

# Stripe (https://dashboard.stripe.com/apikeys)
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...

# Calendly (https://calendly.com)
CALENDLY_URL=https://calendly.com/votre-url

# Réseaux sociaux
SOCIAL_LINKS_FACEBOOK=https://facebook.com/votre-page
SOCIAL_LINKS_LINKEDIN=https://linkedin.com/in/votre-profil
```

### 4. Pour Gmail (envoi d'emails)

1. Activez la validation en 2 étapes sur votre compte Google
2. Générez un [mot de passe d'application](https://myaccount.google.com/apppasswords)
3. Utilisez ce mot de passe dans `SMTP_PASS`

### 5. Pour Stripe (paiement)

1. Créez un compte sur [Stripe](https://stripe.com)
2. Récupérez vos clés API dans le Dashboard
3. En mode test, utilisez les clés `sk_test_` et `pk_test_`

### 6. Pour Calendly (calendrier)

1. Créez un compte gratuit sur [Calendly](https://calendly.com)
2. Configurez vos disponibilités
3. Copiez votre URL de page de réservation

## ▶️ Démarrage

### Mode développement (avec rechargement automatique)

```bash
npm run dev
```

### Mode production

```bash
npm start
```

Le site est accessible sur : **http://localhost:3000**

L'interface d'administration : **http://localhost:3000/admin**

## 🎨 Personnalisation

### Modifier les informations

1. **Nom/Prénom** : Éditez `public/index.html` et remplacez `[Nom]` et `[Prénom]`
2. **Photo** : Ajoutez une photo dans `public/images/avocate.jpg`
3. **Texte de présentation** : Modifiez la section "Présentation" dans `index.html`
4. **Vidéos** : Remplacez les `VIDEO_ID` par les IDs de vos vidéos YouTube
5. **Coordonnées** : Mettez à jour la section "Contact"

### Couleurs du site

Dans `public/css/style.css`, modifiez les variables CSS :

```css
:root {
  --primary-color: #1a365d;    /* Couleur principale (bleu) */
  --secondary-color: #c9a227;  /* Couleur secondaire (doré) */
}
```

## 📱 Interface d'administration

Accessible sur `/admin`, elle permet de :

- Voir tous les rendez-vous
- Filtrer par statut (en attente, confirmés, annulés)
- Confirmer ou annuler un rendez-vous
- Supprimer un rendez-vous
- Voir les détails complets

## 🔒 Sécurité

- Validation des données du formulaire
- Protection CORS
- HTTPS recommandé en production
- Les clés API Stripe ne doivent jamais être exposées côté client

## 🌐 Hébergement

### Options gratuites/peu coûteuses :

- **Render** : https://render.com (Node.js gratuit avec limitations)
- **Railway** : https://railway.app
- **Vercel** : https://vercel.com (avec adaptation pour backend)
- **OVH** : Hébergement mutualisé + Node.js

### Pour la production :

1. Utilisez des clés Stripe en mode live (`sk_live_`)
2. Configurez un nom de domaine
3. Activez HTTPS (Let's Encrypt gratuit)
4. Sauvegardez régulièrement la base de données

## 📞 Support

Pour toute question ou problème, consultez la documentation :

- [Express](https://expressjs.com/)
- [Stripe](https://stripe.com/docs)
- [Nodemailer](https://nodemailer.com/)
- [Calendly](https://help.calendly.com/)

---

**Développé avec ❤️ pour un cabinet d'avocate**
