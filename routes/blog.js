const express = require('express');
const router = express.Router();

// Blog posts database (simulation - à remplacer par une vraie DB)
const blogPosts = [
  {
    id: 1,
    title: 'Que faire en cas de garde à vue ?',
    category: 'penal',
    categoryLabel: 'Droit pénal',
    icon: 'fa-handcuffs',
    date: '2026-01-10',
    readTime: 5,
    excerpt: 'Les droits fondamentaux dont vous disposez pendant une garde à vue et les réflexes à adopter.',
    content: `
      <h2>La garde à vue : définition et droits</h2>
      <p>La garde à vue est une mesure de contrainte prise par les autorités policières dans le cadre d'une enquête pénale. Vous ne pouvez pas quitter les locaux de police pendant toute la durée de la mesure.</p>

      <h3>Vos droits fondamentaux</h3>
      <ul>
        <li><strong>Droit à l'information :</strong> Vous devez être informé des raisons de votre garde à vue et de l'infraction suspectée.</li>
        <li><strong>Droit à un avocat :</strong> Vous pouvez être assisté par un avocat dès le début de la garde à vue. Si vous n'en avez pas, un avocat commis d'office vous sera désigné.</li>
        <li><strong>Droit au silence :</strong> Depuis 2011, vous avez le droit de vous taire et de ne pas répondre aux questions.</li>
        <li><strong>Droit à un examen médical :</strong> Vous pouvez demander à être examiné par un médecin.</li>
        <li><strong>Droit de prévenir un proche :</strong> Vous pouvez demander à ce qu'un membre de votre famille ou votre employeur soit informé.</li>
      </ul>

      <h3>Les réflexes à adopter</h3>
      <ol>
        <li><strong>Ne paniquez pas :</strong> Restez calme et courtois avec les enquêteurs.</li>
        <li><strong>Exigez votre avocat :</strong> Ne répondez à aucune question sans la présence de votre avocat.</li>
        <li><strong>Ne signez rien :</strong> Relisez attentivement tous les documents avant de les signer.</li>
        <li><strong>Notez mentalement :</strong> Mémorisez les noms des enquêteurs et les heures importantes.</li>
      </ol>

      <h3>Durée de la garde à vue</h3>
      <p>La durée initiale est de <strong>24 heures</strong>, renouvelable une fois pour une durée totale de 48 heures. Pour certaines infractions graves (terrorisme, trafic de stupéfiants), la durée peut aller jusqu'à 96 heures.</p>

      <div class="alert-urgent">
        <strong>⚠️ Urgence :</strong> Si vous ou un proche êtes en garde à vue, contactez immédiatement le cabinet au <strong>06 XX XX XX XX</strong> (disponible 24h/24 – 7j/7).
      </div>
    `
  },
  {
    id: 2,
    title: 'Licenciement abusif : comment se défendre ?',
    category: 'travail',
    categoryLabel: 'Droit du travail',
    icon: 'fa-file-contract',
    date: '2026-01-05',
    readTime: 8,
    excerpt: 'Délais, preuves à réunir, indemnités possibles : le guide complet pour agir aux prud\'hommes.',
    content: `
      <h2>Le licenciement abusif : définition</h2>
      <p>Un licenciement est considéré comme abusif lorsqu'il est dépourvu de cause réelle et sérieuse. L'employeur doit justifier d'un motif valable et proportionné.</p>

      <h3>Les délais pour agir</h3>
      <p>Vous disposez d'un délai de <strong>12 mois</strong> à compter de la notification du licenciement pour saisir le Conseil de Prud'hommes. Ce délai est impératif : au-delà, votre demande sera irrecevable.</p>

      <h3>Les preuves à réunir</h3>
      <ul>
        <li>Votre contrat de travail</li>
        <li>Vos bulletins de salaire</li>
        <li>La lettre de licenciement</li>
        <li>Tous les documents relatifs à votre emploi (mails, courriers, évaluations...)</li>
        <li>Les témoignages de collègues (si possible)</li>
        <li>Tout élément prouvant le caractère abusif du licenciement</li>
      </ul>

      <h3>Les indemnités possibles</h3>
      <p>Si le licenciement est jugé abusif, vous pouvez obtenir :</p>
      <ul>
        <li><strong>L'indemnité légale de licenciement</strong> (si vous y aviez droit)</li>
        <li><strong>L'indemnité compensatrice de préavis</strong> (si vous ne l'avez pas effectué)</li>
        <li><strong>Des dommages-intérêts</strong> pour licenciement sans cause réelle et sérieuse</li>
        <li><strong>Le remboursement des frais de procédure</strong></li>
      </ul>

      <h3>Utilisez notre simulateur</h3>
      <p>Notre cabinet met à votre disposition un <strong>simulateur d'indemnités</strong> pour estimer le montant potentiel de vos droits. Rendez-vous dans la section "Simulateur" de ce site.</p>
    `
  },
  {
    id: 3,
    title: 'Comment choisir son avocat ?',
    category: 'conseil',
    categoryLabel: 'Conseils',
    icon: 'fa-shield-alt',
    date: '2025-12-28',
    readTime: 6,
    excerpt: 'Les critères essentiels pour trouver l\'avocat qui correspond à votre situation et vos besoins.',
    content: `
      <h2>Choisir son avocat : une décision importante</h2>
      <p>Le choix de votre avocat est déterminant pour l'issue de votre affaire. Voici les critères à prendre en compte.</p>

      <h3>1. La spécialisation</h3>
      <p>Le droit est vaste. Privilégiez un avocat spécialisé dans le domaine qui vous concerne :</p>
      <ul>
        <li>Droit pénal pour les infractions et gardes à vue</li>
        <li>Droit du travail pour les litiges avec votre employeur</li>
        <li>Droit de la famille pour les divorces et successions</li>
      </ul>

      <h3>2. L'expérience</h3>
      <p>Un avocat expérimenté dans votre type d'affaire aura les réflexes et la connaissance des juridictions locales.</p>

      <h3>3. La disponibilité</h3>
      <p>En particulier pour le droit pénal, la réactivité est cruciale. Assurez-vous que votre avocat est joignable en cas d'urgence.</p>

      <h3>4. La transparence sur les honoraires</h3>
      <p>Un avocat sérieux vous proposera une convention d'honoraires écrite et détaillée dès la première consultation.</p>

      <h3>5. Le feeling personnel</h3>
      <p>La relation de confiance avec votre avocat est essentielle. N'hésitez pas à rencontrer plusieurs avocats avant de choisir.</p>
    `
  },
  {
    id: 4,
    title: "Réforme des prud hommes 2026",
    category: 'actualite',
    categoryLabel: 'Actualités',
    icon: 'fa-newspaper',
    date: '2026-01-15',
    readTime: 4,
    excerpt: 'Les changements majeurs qui entrent en vigueur cette année et leur impact sur vos démarches.',
    content: `
      <h2>Réforme des Prud'hommes 2026 : ce qui change</h2>
      <p>Plusieurs mesures entrent en vigueur cette année pour accélérer le traitement des dossiers aux Conseils de Prud'hommes.</p>

      <h3>Les principales modifications</h3>
      <ul>
        <li><strong>Raccourcissement des délais :</strong> La phase de conciliation est désormais limitée à 3 mois maximum.</li>
        <li><strong>Dématérialisation :</strong> Toutes les requêtes peuvent être déposées en ligne.</li>
        <li><strong>Médiation obligatoire :</strong> Une tentative de médiation est systématiquement proposée avant le jugement.</li>
      </ul>

      <h3>Impact pour les justiciables</h3>
      <p>Ces réformes devraient permettre une résolution plus rapide des litiges, mais rendent la préparation du dossier encore plus cruciale.</p>
    `
  },
  {
    id: 5,
    title: 'Harcèlement moral : reconnaître les signes',
    category: 'travail',
    categoryLabel: 'Droit du travail',
    icon: 'fa-exclamation-triangle',
    date: '2026-01-20',
    readTime: 7,
    excerpt: 'Comment identifier et prouver le harcèlement moral au travail pour faire valoir ses droits.',
    content: `
      <h2>Le harcèlement moral au travail</h2>
      <p>Le harcèlement moral se définit comme des agissements répétés ayant pour objet ou pour effet une dégradation des conditions de travail.</p>

      <h3>Les signes caractéristiques</h3>
      <ul>
        <li>Isolement professionnel (mise au placard)</li>
        <li>Critiques répétées et humiliantes</li>
        <li>Surcharge ou sous-charge de travail</li>
        <li>Retards de salaire, privation de moyens</li>
        <li>Atteintes à la dignité</li>
      </ul>

      <h3>Comment prouver le harcèlement ?</h3>
      <p>La preuve du harcèlement moral est délicate. Voici les éléments à recueillir :</p>
      <ul>
        <li>Emails, courriers, notes de service</li>
        <li>Certificats médicaux (médecin traitant, psychiatre)</li>
        <li>Témoignages de collègues</li>
        <li>Journal de bord avec dates et faits précis</li>
      </ul>

      <h3>Les recours possibles</h3>
      <ul>
        <li>Signalement à l'employeur (LRAR)</li>
        <li>Saisine des Prud'hommes</li>
        <li>Plainte pénale (article 222-33-2 du Code pénal)</li>
        <li>Saisine de l'inspection du travail</li>
      </ul>
    `
  },
  {
    id: 6,
    title: 'Comparution immédiate : comprendre la procédure',
    category: 'penal',
    categoryLabel: 'Droit pénal',
    icon: 'fa-balance-scale',
    date: '2026-01-08',
    readTime: 6,
    excerpt: 'Déroulement, droits de la défense et stratégies possibles face à cette procédure accélérée.',
    content: `
      <h2>La comparution immédiate</h2>
      <p>Cette procédure permet au parquet de juger immédiatement une personne majeure pour un délit flagrant.</p>

      <h3>Les conditions</h3>
      <ul>
        <li>Infraction flagrente</li>
        <li>Peine encourue ≥ 2 ans d'emprisonnement</li>
        <li>Charges suffisantes contre la personne</li>
      </ul>

      <h3>Déroulement</h3>
      <ol>
        <li>Interpellation et garde à vue</li>
        <li>Présentation au procureur</li>
        <li>Audience devant le tribunal (le jour même ou sous 48h)</li>
        <li>Jugement immédiat ou mise en délibéré</li>
      </ol>

      <h3>Vos droits</h3>
      <ul>
        <li>Droit à un avocat (commis d'office si nécessaire)</li>
        <li>Droit de demander un délai pour préparer la défense (2 à 4 semaines)</li>
        <li>Droit au silence</li>
      </ul>

      <div class="alert-urgent">
        <strong>⚠️ Conseil :</strong> En cas de comparution immédiate, demandez systématiquement un délai pour préparer votre défense avec votre avocat.
      </div>
    `
  }
];

// GET /api/blog - Get all blog posts
router.get('/', (req, res) => {
  const { category, search } = req.query;

  let filteredPosts = blogPosts;

  // Filter by category
  if (category && category !== 'all') {
    filteredPosts = filteredPosts.filter(post => post.category === category);
  }

  // Search in title and excerpt
  if (search) {
    const searchLower = search.toLowerCase();
    filteredPosts = filteredPosts.filter(post =>
      post.title.toLowerCase().includes(searchLower) ||
      post.excerpt.toLowerCase().includes(searchLower) ||
      post.category.toLowerCase().includes(searchLower)
    );
  }

  // Sort by date (newest first)
  filteredPosts.sort((a, b) => new Date(b.date) - new Date(a.date));

  res.json(filteredPosts);
});

// GET /api/blog/:id - Get single blog post
router.get('/:id', (req, res) => {
  const post = blogPosts.find(p => p.id === parseInt(req.params.id));

  if (!post) {
    return res.status(404).json({ error: 'Article non trouvé' });
  }

  res.json(post);
});

// GET /api/blog/categories - Get all categories
router.get('/categories', (req, res) => {
  const categories = [
    { id: 'all', name: 'Tous', icon: 'fa-th' },
    { id: 'penal', name: 'Droit pénal', icon: 'fa-gavel' },
    { id: 'travail', name: 'Droit du travail', icon: 'fa-briefcase' },
    { id: 'conseil', name: 'Conseils', icon: 'fa-lightbulb' },
    { id: 'actualite', name: 'Actualités', icon: 'fa-newspaper' }
  ];

  res.json(categories);
});

module.exports = router;
