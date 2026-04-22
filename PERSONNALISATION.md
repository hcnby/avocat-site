# 📝 Guide de personnalisation - Cabinet Avocat

Ce fichier t'aide à personnaliser le site pour ton amie avocate.

---

## ✅ Ce qui fonctionne MAINTENANT (sans configuration)

| Fonctionnalité | Description |
|----------------|-------------|
| ✅ | Formulaire de rendez-vous (stocké en base de données) |
| ✅ | Interface d'administration pour voir les RDV et rappels (`/admin`) |
| ✅ | Page de présentation avec photo |
| ✅ | Section vidéos (à remplir avec les vrais IDs YouTube) |
| ✅ | Section contact |
| ✅ | **🚨 Bouton SOS Urgence** (appel direct) |
| ✅ | **💬 Bouton WhatsApp** (chat direct) |
| ✅ | **📞 Rappel Rapide** (formulaire modal) |
| ✅ | **❓ FAQ Interactive** (accordéon) |
| ✅ | **⭐ Témoignages Clients** |
| ✅ | **💰 Estimateur d'Honoraires** |
| ✅ | Design responsive et moderne |

---

## 📞 Configuration du téléphone (IMPORTANT)

### Dans `public/index.html`

Cherche cette section (vers la ligne ~30) :

```javascript
const PHONE_CONFIG = {
  display: '0600000000',      // Numéro affiché (format 06 XX XX XX XX)
  intl: '33600000000'          // Numéro international pour WhatsApp (sans le +)
};
```

Remplace par le vrai numéro :
```javascript
const PHONE_CONFIG = {
  display: '06 12 34 56 78',   // Format affiché
  intl: '33612345678'          // Pour WhatsApp (33 + numéro sans le 0)
};
```

**Exemple :** Si le numéro est `06 98 76 54 32`
- `display: '06 98 76 54 32'`
- `intl: '33698765432'`

---

## ⏳ À configurer PLUS TARD

### 1. Email (pour recevoir les RDV par email)

Dans `.env`, modifie :
```env
SMTP_USER=ton_email@gmail.com
SMTP_PASS=ton_mot_de_passe_application
LAWYER_EMAIL=email_de_l_avocate@exemple.com
```

**Pour Gmail :**
1. Va sur https://myaccount.google.com/security
2. Active la validation en 2 étapes
3. Génère un mot de passe d'application : https://myaccount.google.com/apppasswords
4. Utilise ce mot de passe dans `SMTP_PASS`

---

### 2. Stripe (paiement en ligne)

1. Crée un compte sur https://stripe.com
2. Va dans https://dashboard.stripe.com/apikeys
3. Copie les clés :
   ```env
   STRIPE_SECRET_KEY=sk_test_...
   STRIPE_PUBLISHABLE_KEY=pk_test_...
   ```

---

### 3. Calendly (calendrier interactif)

1. Crée un compte gratuit sur https://calendly.com
2. Configure les disponibilités
3. Copie ton URL de page (ex: `https://calendly.com/maitre-nom`)
4. Dans `index.html`, remplace la section `.calendly-wrapper` par :
   ```html
   <div class="calendly-inline-widget"
        data-url="https://calendly.com/TON_URL"
        style="min-width:320px;height:630px;"></div>
   <script src="https://assets.calendly.com/assets/external/widget.js" async></script>
   ```

---

## 🎨 Changer les couleurs

Dans `public/css/style.css`, modifie les variables :

```css
:root {
  --primary-color: #0f172a;    /* Bleu nuit actuel */
  --secondary-color: #b8860b;  /* Doré actuel */
}
```

Quelques idées de combinaisons :

| Style | Primary | Secondary |
|-------|---------|-----------|
| Classique | `#1a365d` (bleu) | `#c9a227` (doré) |
| Moderne | `#2c3e50` (gris foncé) | `#e74c3c` (rouge) |
| Élégant | `#1e272e` (noir) | `#f0932b` (orange) |
| Doux | `#4a69bd` (bleu clair) | `#ffa801` (jaune) |

---

## ✏️ Modifier les textes principaux

Ouvre `public/index.html` et cherche/remplace :

| À remplacer | Par quoi |
|-------------|----------|
| `Maître Amel BENSACI` | Le nom complet de l'avocate |
| `Avocate au Barreau de Paris` | Ville du barreau |
| `Droit pénal & droit du travail` | Ses domaines d'intervention |
| `VIDEO_ID_1` | ID de la 1ère vidéo YouTube |
| Les témoignages | De vrais témoignages (anonymisés) |
| Les questions FAQ | Les questions réelles posées |

---

## 🎥 Intégrer des vidéos YouTube

1. Va sur la vidéo YouTube
2. Clique sur **Partager** → **Intégrer**
3. Copie l'URL dans le `src` de l'iframe
4. Remplace `VIDEO_ID_1`, `VIDEO_ID_2`, etc.

Exemple :
```html
<iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ" ...></iframe>
```

---

## 📊 Comprendre l'admin (`/admin`)

### Tableau de bord

L'admin a maintenant 2 onglets :

1. **📅 Rendez-vous** : Voir et gérer les demandes de RDV
   - Statut : En attente / Confirmé / Annulé
   - Actions : Voir détails, Confirmer, Annuler, Supprimer

2. **📞 Rappels** : Voir les demandes de rappel rapide
   - Statut : À rappeler / Rappelé
   - Actions : Appeler directement, Marquer comme rappelé, Supprimer

### Stats affichées

- Nombre de RDV en attente
- Nombre de RDV confirmés
- Nombre de RDV annulés
- Nombre de rappels à faire

---

## 🚀 Lancer le site

```bash
cd avocat-site
npm install
npm start
```

Puis ouvre :
- **Site :** http://localhost:3000
- **Admin :** http://localhost:3000/admin

---

## 📁 Structure des fichiers

```
avocat-site/
├── public/
│   ├── index.html       # Page principale (à modifier)
│   ├── admin.html       # Interface admin
│   ├── css/
│   │   ├── style.css    # Styles du site
│   │   └── admin.css    # Styles de l'admin
│   ├── js/
│   │   ├── main.js      # JavaScript du site
│   │   └── admin.js     # JavaScript de l'admin
│   └── images/
│       └── Photo d'Amel.jpeg  # Photo de l'avocate
├── routes/
│   ├── appointments.js  # API des rendez-vous
│   ├── callbacks.js     # API des rappels
│   └── payment.js       # API de paiement
├── db/
│   └── database.js      # Configuration base de données
├── .env                 # Configuration (à modifier)
├── .env.example         # Exemple de configuration
└── server.js            # Serveur principal
```

---

## 💡 Fonctionnalités originales incluses

| Fonctionnalité | Pourquoi c'est utile |
|----------------|----------------------|
| 🚨 **SOS Urgence** | Pour les gardes à vue et comparutions immédiates - appel en 1 clic |
| 💬 **WhatsApp** | Contact informel et rapide, surtout pour les jeunes clients |
| 📞 **Rappel Rapide** | Formulaire ultra-rapide (juste le téléphone) pour être rappelé sous 24h |
| ❓ **FAQ** | Répond aux questions fréquentes sans appeler |
| ⭐ **Témoignages** | Preuve sociale pour rassurer les nouveaux clients |
| 💰 **Estimateur** | Transparence sur les prix - filtre les demandes sérieuses |

---

## 📝 Checklist de personnalisation

- [ ] Modifier le numéro de téléphone dans `index.html` (PHONE_CONFIG)
- [ ] Changer l'email dans `.env` (LAWYER_EMAIL)
- [ ] Mettre la vraie photo dans `public/images/`
- [ ] Remplacer les IDs des vidéos YouTube
- [ ] Modifier les textes de présentation
- [ ] Personnaliser les questions de la FAQ
- [ ] Ajouter de vrais témoignages
- [ ] Configurer l'email SMTP (optionnel)
- [ ] Configurer Stripe (optionnel)
- [ ] Configurer Calendly (optionnel)

---

**Besoin d'aide ?** Ouvre un fichier et cherche le commentaire `<!--` ou `//` pour les instructions.
