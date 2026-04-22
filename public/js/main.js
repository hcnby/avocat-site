// =============================================
// JavaScript - Cabinet Avocat
// =============================================

document.addEventListener('DOMContentLoaded', function() {

  // --- Mobile Menu Toggle ---
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
      navLinks.classList.toggle('active');
    });
  }

  // --- Close mobile menu on link click ---
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function() {
      navLinks.classList.remove('active');
    });
  });

  // --- Navbar scroll effect ---
  const navbar = document.querySelector('.navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
      navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
    } else {
      navbar.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
    }

    lastScroll = currentScroll;
  });

  // --- Rendez-vous Form Handler ---
  const rdvForm = document.getElementById('rdv-form');
  const formMessage = document.getElementById('form-message');

  if (rdvForm) {
    rdvForm.addEventListener('submit', async function(e) {
      e.preventDefault();

      const formData = new FormData(rdvForm);
      const data = Object.fromEntries(formData);

      // Validate date is not in the past
      if (data.date_rdv) {
        const selectedDate = new Date(data.date_rdv);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
          showFormMessage(formMessage, 'La date ne peut pas être dans le passé.', 'error');
          return;
        }
      }

      // Disable button
      const submitBtn = rdvForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Envoi en cours...';

      try {
        const response = await fetch('/api/appointments', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
          showFormMessage(formMessage, 'Votre demande de rendez-vous a été envoyée avec succès. Nous vous contacterons bientôt.', 'success');
          rdvForm.reset();
        } else {
          const errorMsg = result.errors ? result.errors.map(e => e.msg).join(', ') : 'Une erreur est survenue';
          showFormMessage(formMessage, errorMsg, 'error');
        }
      } catch (error) {
        console.error('Erreur:', error);
        showFormMessage(formMessage, 'Erreur de connexion. Veuillez réessayer.', 'error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }

  // --- Payment Form Handler ---
  const paymentForm = document.getElementById('payment-form');
  const paymentMessage = document.getElementById('payment-message');

  if (paymentForm && paymentForm.style.display !== 'none') {
    paymentForm.addEventListener('submit', async function(e) {
      e.preventDefault();

      const formData = new FormData(paymentForm);
      const data = Object.fromEntries(formData);

      // Disable button
      const submitBtn = paymentForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Redirection...';

      try {
        const response = await fetch('/api/payment/create-checkout', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok && result.url) {
          showFormMessage(paymentMessage, 'Redirection vers Stripe...', 'success');
          // Redirect to Stripe Checkout
          window.location.href = result.url;
        } else {
          showFormMessage(paymentMessage, result.error || 'Une erreur est survenue', 'error');
        }
      } catch (error) {
        console.error('Erreur:', error);
        showFormMessage(paymentMessage, 'Erreur de connexion. Veuillez réessayer.', 'error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }

  // --- Helper: Show form message ---
  function showFormMessage(element, message, type) {
    element.textContent = message;
    element.className = 'form-message ' + type;
    element.style.display = 'block';

    // Auto-hide after 5 seconds for success messages
    if (type === 'success') {
      setTimeout(() => {
        element.style.display = 'none';
      }, 5000);
    }
  }

  // --- Payment Success/Cancel Pages ---
  const urlParams = new URLSearchParams(window.location.search);
  const sessionId = urlParams.get('session_id');

  if (window.location.pathname.includes('payment-success')) {
    const successSection = document.getElementById('payment-success');
    const rdvSection = document.getElementById('rdv');
    if (successSection) {
      successSection.style.display = 'block';
      if (rdvSection) rdvSection.style.display = 'none';
    }
  }

  if (window.location.pathname.includes('payment-cancel')) {
    const cancelSection = document.getElementById('payment-cancel');
    const rdvSection = document.getElementById('rdv');
    if (cancelSection) {
      cancelSection.style.display = 'block';
      if (rdvSection) rdvSection.style.display = 'none';
    }
  }

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navbarHeight = navbar.offsetHeight;
        const targetPosition = target.offsetTop - navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // --- Set minimum date for appointment form ---
  const dateInput = document.getElementById('date_rdv');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  // --- Animation on scroll ---
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe sections
  document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
  });

  // --- Console info ---
  console.log('%c Cabinet Avocat - Site chargé avec succès ', 'background: #1a365d; color: #c9a227; padding: 5px; border-radius: 3px;');

  // --- FAQ Toggle ---
  window.toggleFaq = function(button) {
    const answer = button.nextElementSibling;
    const isOpen = answer.classList.contains('open');

    // Close all FAQs
    document.querySelectorAll('.faq-answer').forEach(a => {
      a.classList.remove('open');
      a.style.maxHeight = '0';
    });
    document.querySelectorAll('.faq-question').forEach(q => {
      q.classList.remove('active');
    });

    // Open clicked FAQ if it wasn't open
    if (!isOpen) {
      answer.classList.add('open');
      answer.style.maxHeight = answer.scrollHeight + 'px';
      button.classList.add('active');
    }
  };

  // --- Rappel Rapide Form Handler ---
  const rappelForm = document.getElementById('rappel-form');
  const rappelMessage = document.getElementById('rappel-message');

  if (rappelForm) {
    rappelForm.addEventListener('submit', async function(e) {
      e.preventDefault();

      const formData = new FormData(rappelForm);
      const data = Object.fromEntries(formData);

      const submitBtn = rappelForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Envoi en cours...';

      try {
        const response = await fetch('/api/callbacks', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
          showFormMessage(rappelMessage, 'Demande enregistrée. Nous vous rappellerons sous 24h.', 'success');
          rappelForm.reset();
          setTimeout(() => {
            document.getElementById('rappel-modal').style.display = 'none';
          }, 2000);
        } else {
          showFormMessage(rappelMessage, result.error || 'Une erreur est survenue', 'error');
        }
      } catch (error) {
        console.error('Erreur:', error);
        showFormMessage(rappelMessage, 'Erreur de connexion. Veuillez réessayer.', 'error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }

  // --- Estimateur d'honoraires ---
  window.updateEstimate = function() {
    const type = document.getElementById('est-type')?.value;
    const urgence = document.getElementById('est-urgence')?.value;
    const deplacement = document.getElementById('est-deplacement')?.value;
    const resultDiv = document.getElementById('estimate-result');

    if (!type) {
      resultDiv.innerHTML = '<p class="estimate-text">Sélectionnez une option pour voir l\'estimation</p>';
      return;
    }

    // Base estimates (in euros)
    const estimates = {
      'garde_vue': { min: 800, max: 1500 },
      'comparution': { min: 1500, max: 3000 },
      'correctionnel': { min: 2000, max: 5000 },
      'appel': { min: 3000, max: 8000 },
      'prud_hommes': { min: 1500, max: 4000 },
      'rupture': { min: 800, max: 2500 },
      'harclement': { min: 1200, max: 3500 },
      'conseil': { min: 150, max: 300 }
    };

    let { min, max } = estimates[type] || { min: 500, max: 2000 };

    // Adjust for urgency
    if (urgence === 'oui') {
      min *= 1.3;
      max *= 1.3;
    }

    // Adjust for travel
    if (deplacement === 'oui') {
      min += 100;
      max += 200;
    } else if (deplacement === 'province') {
      min += 300;
      max += 500;
    }

    resultDiv.innerHTML = `
      <p class="estimate-text">Fourchette estimée :</p>
      <p class="estimate-amount">${Math.round(min)} € - ${Math.round(max)} €</p>
      <p style="font-size: 0.875rem; opacity: 0.8; margin-top: 0.5rem;">HT (honoraires de base)</p>
    `;
  };

  // =============================================
  // Chatbot Juridique IA
  // =============================================
  window.toggleChatbot = function() {
    const chatbotWindow = document.getElementById('chatbot-window');
    if (chatbotWindow) {
      chatbotWindow.classList.toggle('active');
    }
  };

  window.handleChatbotKeyPress = function(event) {
    if (event.key === 'Enter') {
      sendMessage();
    }
  };

  window.sendMessage = function() {
    const input = document.getElementById('chatbot-input');
    const messagesContainer = document.getElementById('chatbot-messages');
    const message = input.value.trim();

    if (!message) return;

    // Add user message
    const userMessageDiv = document.createElement('div');
    userMessageDiv.className = 'chatbot-message user';
    userMessageDiv.textContent = message;
    messagesContainer.appendChild(userMessageDiv);

    input.value = '';
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Process and get bot response
    setTimeout(() => {
      const botResponse = getChatbotResponse(message);
      const botMessageDiv = document.createElement('div');
      botMessageDiv.className = 'chatbot-message bot';
      botMessageDiv.innerHTML = botResponse;
      messagesContainer.appendChild(botMessageDiv);
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 500);
  };

  window.askQuickQuestion = function(topic) {
    const questions = {
      'garde_vue': 'Que faire en cas de garde à vue ?',
      'licenciement': 'Quels sont mes droits en cas de licenciement ?',
      'harcèlement': 'Comment prouver le harcèlement au travail ?',
      'prudhommes': 'Comment saisir les prud\'hommes ?'
    };

    const input = document.getElementById('chatbot-input');
    input.value = questions[topic] || '';
    sendMessage();
  };

  window.getChatbotResponse = function(message) {
    const msg = message.toLowerCase();

    // Keyword-based responses
    if (msg.includes('garde à vue') || msg.includes('gardé à vue') || msg.includes('police') || msg.includes('gendarmerie')) {
      return `
        <strong>🚨 Garde à vue - Vos droits :</strong>
        <ul>
          <li>Vous avez le droit à un avocat dès le début</li>
          <li>Vous pouvez garder le silence</li>
          <li>Vous avez droit à un examen médical</li>
          <li>Ne signez rien sans votre avocat</li>
        </ul>
        <p>⚠️ <strong>Urgence :</strong> Contactez immédiatement le cabinet au 06 XX XX XX XX</p>
      `;
    }

    if (msg.includes('licenciement') || msg.includes('licencié') || msg.includes('viré')) {
      return `
        <strong>⚖️ Licenciement - Délais et actions :</strong>
        <ul>
          <li>Délai pour agir aux prud'hommes : 12 mois</li>
          <li>Conservez tous les documents (mails, courriers)</li>
          <li>Ne signez aucun document sans conseil</li>
        </ul>
        <p>📋 <strong>Prochaine étape :</strong> Utilisez notre simulateur d'indemnités pour estimer vos droits.</p>
      `;
    }

    if (msg.includes('harcèlement') || msg.includes('harcèlement moral') || msg.includes('harcèlement sexuel')) {
      return `
        <strong>📢 Harcèlement au travail :</strong>
        <ul>
          <li>Documentez chaque incident (dates, témoins)</li>
          <li>Signalez à votre employeur (LRAR)</li>
          <li>Consultez un médecin pour certificat</li>
          <li>Dépôt de plainte possible au pénal</li>
        </ul>
        <p>💡 <strong>Conseil :</strong> Notre cabinet est spécialisé dans ces dossiers délicats.</p>
      `;
    }

    if (msg.includes('prud\'hommes') || msg.includes('prudhommes') || msg.includes('conseil de prud\'hommes')) {
      return `
        <strong>🏛️ Prud'hommes - Procédure :</strong>
        <ul>
          <li>Requête à déposer au greffe</li>
          <li>Conciliation obligatoire (1-3 mois)</li>
          <li>Jugement : 6-18 mois en moyenne</li>
          <li>Avocat fortement recommandé</li>
        </ul>
        <p>📊 <strong>Outil :</strong> Essayez notre timeline interactive pour visualiser la procédure.</p>
      `;
    }

    if (msg.includes('tarif') || msg.includes('prix') || msg.includes('honoraires') || msg.includes('coût') || msg.includes('cout')) {
      return `
        <strong>💰 Honoraires :</strong>
        <ul>
          <li>Première consultation : sur devis</li>
          <li>Forfait garde à vue : disponible</li>
          <li>Convention écrite systématique</li>
          <li>Aide juridictionnelle possible</li>
        </ul>
        <p>📊 <strong>Outil :</strong> Utilisez notre estimateur dans la section Honoraires.</p>
      `;
    }

    if (msg.includes('rendez-vous') || msg.includes('rdv') || msg.includes('consultation') || msg.includes('rencontre')) {
      return `
        <strong>📅 Prendre rendez-vous :</strong>
        <ul>
          <li>Formulaire en ligne disponible</li>
          <li>Urgence : appelez directement</li>
          <li>Visioconférence possible</li>
          <li>Rappel sous 24h ouvrées</li>
        </ul>
        <p>🔗 <strong>Action :</strong> Allez à la section "Rendez-vous" ou cliquez sur le bouton SOS.</p>
      `;
    }

    if (msg.includes('bonjour') || msg.includes('salut') || msg.includes('hello')) {
      return `
        <strong>Bonjour ! 👋</strong>
        <p>Je suis l'assistant juridique virtuel. Comment puis-je vous aider aujourd'hui ?</p>
        <p>Vous pouvez me poser des questions sur :</p>
        <ul>
          <li>La garde à vue et le droit pénal</li>
          <li>Le licenciement et les prud'hommes</li>
          <li>Le harcèlement au travail</li>
          <li>Les honoraires et rendez-vous</li>
        </ul>
      `;
    }

    // Default response
    return `
      <strong>🤔 Je n'ai pas trouvé de réponse précise.</strong>
      <p>Pour une question juridique spécifique, je vous recommande de :</p>
      <ul>
        <li>Consulter notre FAQ</li>
        <li>Lire notre blog juridique</li>
        <li>Prendre rendez-vous avec Maître Bensaci</li>
      </ul>
      <p>⚖️ <strong>Rappel :</strong> Je suis un assistant virtuel, pas un avocat. Seul un avocat peut vous conseiller précisément.</p>
    `;
  };

  // =============================================
  // Simulateur - Calculateur d'indemnités
  // =============================================
  window.switchTab = function(tabName) {
    // Hide all tabs
    document.querySelectorAll('.simulateur-content').forEach(tab => {
      tab.classList.remove('active');
    });
    document.querySelectorAll('.simulateur-tab').forEach(btn => {
      btn.classList.remove('active');
    });

    // Show selected tab
    document.getElementById('tab-' + tabName).classList.add('active');
    event.target.classList.add('active');
  };

  // Calculateur d'indemnités de licenciement
  const calculForm = document.getElementById('calcul-indemnites');
  if (calculForm) {
    calculForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const anciennete = parseFloat(document.getElementById('anciennete').value);
      const salaire = parseFloat(document.getElementById('salaire').value);
      const effectif = document.getElementById('effectif').value;
      const age = parseInt(document.getElementById('age').value);
      const handicap = document.getElementById('handicap').value;

      // Calcul indemnité légale (simplifié)
      let indemniteLegale = 0;

      if (anciennete >= 1) {
        // 1/4 de mois par année pour les 10 premières années
        const annees10 = Math.min(anciennete, 10);
        indemniteLegale += (1/4) * annees10 * salaire;

        // 1/3 de mois par année au-delà de 10 ans
        if (anciennete > 10) {
          indemniteLegale += (1/3) * (anciennete - 10) * salaire;
        }
      }

      // Majoration si > 50 ans et 2 ans d'ancienneté
      if (age > 50 && anciennete >= 2) {
        indemniteLegale *= 1.15;
      }

      // Majoration handicap ou protégé
      if (handicap === 'handicap' || handicap === 'protege') {
        indemniteLegale *= 1.2;
      }

      // Estimation conventionnelle (moyenne haute)
      const indemniteConventionnelle = indemniteLegale * 1.3;

      // Total (on prend le plus avantageux)
      const total = Math.max(indemniteLegale, indemniteConventionnelle);

      // Affichage
      document.getElementById('indemnite-legale').textContent = Math.round(indemniteLegale).toLocaleString('fr-FR') + ' €';
      document.getElementById('indemnite-conventionnelle').textContent = Math.round(indemniteConventionnelle).toLocaleString('fr-FR') + ' €';
      document.getElementById('indemnite-total').textContent = Math.round(total).toLocaleString('fr-FR') + ' €';

      document.getElementById('resultat-indemnites').style.display = 'block';
      document.getElementById('resultat-indemnites').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  // Timeline interactive
  window.showTimeline = function(type) {
    document.querySelectorAll('.timeline-container').forEach(tl => {
      tl.classList.remove('active');
    });
    document.querySelectorAll('.timeline-btn').forEach(btn => {
      btn.classList.remove('active');
    });

    document.getElementById('timeline-' + type).classList.add('active');
    event.target.classList.add('active');
  };

  // =============================================
  // Pré-qualification de dossier
  // =============================================
  window.updateQualificationQuestions = function() {
    const type = document.getElementById('qual-type').value;
    const container = document.getElementById('qualification-questions');

    const questions = {
      'licenciement': `
        <div class="form-group">
          <label>Depuis quand travaillez-vous dans l'entreprise ? *</label>
          <select id="qual-anciennete" required>
            <option value="">-- Sélectionner --</option>
            <option value="moins1an">Moins d'1 an</option>
            <option value="1-5ans">1 à 5 ans</option>
            <option value="5-10ans">5 à 10 ans</option>
            <option value="plus10ans">Plus de 10 ans</option>
          </select>
        </div>
        <div class="form-group">
          <label>Motif invoqué par l'employeur ? *</label>
          <select id="qual-motif" required>
            <option value="">-- Sélectionner --</option>
            <option value="economique">Licenciement économique</option>
            <option value="personnel">Motif personnel</option>
            <option value="faute">Faute (simple/grave/lourde)</option>
            <option value="inaptitude">Inaptitude</option>
            <option value="autre">Autre / Je ne sais pas</option>
          </select>
        </div>
        <div class="form-group">
          <label>Avez-vous reçu une convocation à un entretien préalable ? *</label>
          <select id="qual-entretien" required>
            <option value="oui">Oui</option>
            <option value="non">Non</option>
            <option value="ne_sais_pas">Je ne sais pas</option>
          </select>
        </div>
      `,
      'penal': `
        <div class="form-group">
          <label>Quelle est votre situation ? *</label>
          <select id="qual-situation" required>
            <option value="">-- Sélectionner --</option>
            <option value="garde_vue">Garde à vue en cours</option>
            <option value="mise_examen">Mis(e) en examen</option>
            <option value="convocation">Convocation au tribunal</option>
            <option value="victime">Victime / Plaignant</option>
            <option value="renseignement">Simple renseignement</option>
          </select>
        </div>
        <div class="form-group">
          <label>Type d'infraction concernée ? *</label>
          <select id="qual-infraction" required>
            <option value="">-- Sélectionner --</option>
            <option value="contravention">Contravention</option>
            <option value="delit">Délit</option>
            <option value="crime">Crime</option>
            <option value="ne_sais_pas">Je ne sais pas</option>
          </select>
        </div>
        <div class="form-group">
          <label>Avez-vous déjà un avocat ? *</label>
          <select id="qual-avocat" required>
            <option value="oui">Oui</option>
            <option value="non">Non</option>
          </select>
        </div>
      `,
      'harcèlement': `
        <div class="form-group">
          <label>Depuis combien de temps subissez-vous ces agissements ? *</label>
          <select id="qual-duree" required>
            <option value="">-- Sélectionner --</option>
            <option value="moins3mois">Moins de 3 mois</option>
            <option value="3-6mois">3 à 6 mois</option>
            <option value="6-12mois">6 à 12 mois</option>
            <option value="plus1an">Plus d'1 an</option>
          </select>
        </div>
        <div class="form-group">
          <label>Avez-vous des preuves ou témoins ? *</label>
          <select id="qual-preuves" required>
            <option value="oui">Oui, plusieurs éléments</option>
            <option value="quelques">Quelques éléments</option>
            <option value="non">Non, pas de preuves</option>
          </select>
        </div>
        <div class="form-group">
          <label>Avez-vous signalé la situation à votre employeur ? *</label>
          <select id="qual-signalement" required>
            <option value="oui_ecrit">Oui, par écrit</option>
            <option value="oui_oral">Oui, oralement</option>
            <option value="non">Non</option>
          </select>
        </div>
      `,
      'discrimination': `
        <div class="form-group">
          <label>Quel type de discrimination ? *</label>
          <select id="qual-discrimination" required>
            <option value="">-- Sélectionner --</option>
            <option value="origine">Origine / Ethnie</option>
            <option value="sexe">Sexe / Genre</option>
            <option value="age">Âge</option>
            <option value="religion">Religion</option>
            <option value="handicap">Handicap</option>
            <option value="autre">Autre</option>
          </select>
        </div>
        <div class="form-group">
          <label>Dans quel contexte ? *</label>
          <select id="qual-contexte" required>
            <option value="">-- Sélectionner --</option>
            <option value="embauche">À l'embauche</option>
            <option value="travail">Sur le lieu de travail</option>
            <option value="promotion">Pour une promotion</option>
            <option value="licenciement">Lors du licenciement</option>
          </select>
        </div>
      `
    };

    container.innerHTML = questions[type] || '';
  };

  const qualificationForm = document.getElementById('qualification-form');
  if (qualificationForm) {
    qualificationForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const type = document.getElementById('qual-type').value;
      let score = 50; // Base score
      let details = '';
      let verdict = '';
      let verdictColor = '';

      // Scoring logic based on type
      if (type === 'licenciement') {
        const anciennete = document.getElementById('qual-anciennete')?.value;
        const motif = document.getElementById('qual-motif')?.value;
        const entretien = document.getElementById('qual-entretien')?.value;

        if (anciennete === 'plus10ans') score += 20;
        else if (anciennete === '5-10ans') score += 15;
        else if (anciennete === '1-5ans') score += 10;

        if (motif === 'economique') score += 15;
        if (motif === 'faute') score -= 10;
        if (entretien === 'non') score += 20; // Vice de procédure

        details = '<strong>Points forts :</strong><ul>';
        if (anciennete && ['5-10ans', 'plus10ans'].includes(anciennete)) details += '<li>Ancienneté significative</li>';
        if (entretien === 'non') details += '<li>Vice de procédure (pas d\'entretien préalable)</li>';
        if (motif === 'economique') details += '<li>Licenciement économique (protection renforcée)</li>';
        details += '</ul>';

      } else if (type === 'penal') {
        const situation = document.getElementById('qual-situation')?.value;
        const infraction = document.getElementById('qual-infraction')?.value;
        const avocat = document.getElementById('qual-avocat')?.value;

        if (situation === 'garde_vue') {
          score = 90;
          verdict = 'URGENCE ABSOLUE - Contactez immédiatement un avocat';
        }
        if (situation === 'victime') score += 10;
        if (avocat === 'non') score += 10; // Besoin d'un avocat

        details = '<strong>Analyse :</strong><ul>';
        if (situation === 'garde_vue') details += '<li>⚠️ Situation d\'urgence - Intervention immédiate requise</li>';
        if (infraction === 'crime') details += '<li>Procédure complexe - Assistance avocat indispensable</li>';
        if (avocat === 'non') details += '<li>Vous n\'avez pas encore d\'avocat - Prise en charge possible</li>';
        details += '</ul>';

      } else if (type === 'harcèlement') {
        const duree = document.getElementById('qual-duree')?.value;
        const preuves = document.getElementById('qual-preuves')?.value;
        const signalement = document.getElementById('qual-signalement')?.value;

        if (duree === 'plus1an') score += 15;
        if (preuves === 'oui') score += 25;
        else if (preuves === 'quelques') score += 10;
        if (signalement === 'oui_ecrit') score += 15;

        details = '<strong>Éléments favorables :</strong><ul>';
        if (preuves === 'oui') details += '<li>Preuves et témoins disponibles (élément crucial)</li>';
        if (signalement === 'oui_ecrit') details += '<li>Signalement écrit à l\'employeur (trace écrite)</li>';
        if (duree === 'plus1an') details += '<li>Durée caractérisant la répétition des agissements</li>';
        details += '</ul>';
      }

      // Normalize score
      score = Math.min(100, Math.max(0, score));

      // Determine verdict
      if (score >= 75) {
        verdict = verdict || 'Dossier recevable - Fort potentiel';
        verdictColor = '#059669';
      } else if (score >= 50) {
        verdict = verdict || 'Dossier à analyser - Consultation recommandée';
        verdictColor = '#d97706';
      } else {
        verdict = verdict || 'Dossier complexe - Expertise nécessaire';
        verdictColor = '#dc2626';
      }

      // Update UI
      const scoreCircle = document.getElementById('qualification-score-circle');
      scoreCircle.style.background = `conic-gradient(${verdictColor} ${score}%, var(--border-color) ${score}%)`;
      document.getElementById('qualification-score-value').textContent = score + '%';
      document.getElementById('qualification-verdict').textContent = verdict;
      document.getElementById('qualification-details').innerHTML = details;

      document.getElementById('resultat-qualification').style.display = 'block';
      document.getElementById('resultat-qualification').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  window.downloadQualificationPDF = function() {
    // Simple PDF download simulation
    const score = document.getElementById('qualification-score-value').textContent;
    const verdict = document.getElementById('qualification-verdict').textContent;
    const type = document.getElementById('qual-type').value;

    const content = `
CABINET MAÎTRE AMEL BENSACI
Rapport de Pré-qualification de Dossier

Date: ${new Date().toLocaleDateString('fr-FR')}

Type de dossier: ${type.toUpperCase()}
Score de recevabilité: ${score}
Verdict: ${verdict}

---
Ce rapport est indicatif et ne remplace pas une consultation avec un avocat.
Pour une analyse complète de votre situation, veuillez prendre rendez-vous.

Contact: contact@avocat-bensaci.fr
Tél: 06 XX XX XX XX
    `.trim();

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'qualification-dossier-' + Date.now() + '.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  // =============================================
  // Blog Juridique - Filtres et Recherche
  // =============================================
  window.filterBlog = function(category) {
    document.querySelectorAll('.blog-filter').forEach(btn => {
      btn.classList.remove('active');
    });
    event.target.classList.add('active');

    document.querySelectorAll('.blog-card').forEach(card => {
      if (category === 'all' || card.dataset.category === category) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  };

  window.searchBlog = function() {
    const query = document.getElementById('blog-search-input').value.toLowerCase();
    const cards = document.querySelectorAll('.blog-card');

    cards.forEach(card => {
      const title = card.querySelector('h3').textContent.toLowerCase();
      const content = card.querySelector('p').textContent.toLowerCase();
      const category = card.dataset.category;

      if (title.includes(query) || content.includes(query) || category.includes(query)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  };
});
