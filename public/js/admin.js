// =============================================
// Admin JavaScript - Cabinet Avocat
// =============================================

document.addEventListener('DOMContentLoaded', function() {
  let appointments = [];
  let callbacks = [];
  let currentFilter = 'all';

  // --- Tab switching ---
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      this.classList.add('active');
      document.getElementById('tab-' + this.dataset.tab).classList.add('active');
    });
  });

  // --- Load appointments ---
  async function loadAppointments() {
    try {
      const response = await fetch('/api/appointments');
      if (!response.ok) throw new Error('Erreur de chargement');

      appointments = await response.json();
      renderAppointments();
      updateStats();
    } catch (error) {
      console.error('Erreur:', error);
      document.getElementById('appointments-body').innerHTML = `
        <tr>
          <td colspan="7" style="color: #e74c3c;">Erreur de chargement des données</td>
        </tr>
      `;
    }
  }

  // --- Load callbacks ---
  async function loadCallbacks() {
    try {
      const response = await fetch('/api/callbacks');
      if (!response.ok) throw new Error('Erreur de chargement');

      callbacks = await response.json();
      renderCallbacks();
      updateCallbackStats();
    } catch (error) {
      console.error('Erreur:', error);
      document.getElementById('callbacks-body').innerHTML = `
        <tr>
          <td colspan="6" style="color: #e74c3c;">Erreur de chargement</td>
        </tr>
      `;
    }
  }

  // --- Render appointments table ---
  function renderAppointments() {
    const tbody = document.getElementById('appointments-body');

    let filtered = appointments;
    if (currentFilter !== 'all') {
      filtered = appointments.filter(a => a.statut === currentFilter);
    }

    if (filtered.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align: center; color: #666;">Aucun rendez-vous</td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = filtered.map(app => `
      <tr data-id="${app.id}">
        <td>${formatDate(app.created_at)}</td>
        <td><strong>${app.nom}</strong> ${app.prenom}</td>
        <td>${app.telephone}</td>
        <td>${app.email}</td>
        <td>${app.date_rdv ? formatDate(app.date_rdv) : '-'} ${app.heure_rdv ? 'à ' + app.heure_rdv : ''}</td>
        <td><span class="status-badge status-${app.statut}">${formatStatut(app.statut)}</span></td>
        <td>
          <div class="action-buttons">
            <button class="action-btn view" onclick="viewAppointment(${app.id})">
              <i class="fas fa-eye"></i>
            </button>
            ${app.statut === 'en_attente' ? `
              <button class="action-btn confirm" onclick="updateStatus(${app.id}, 'confirme')">
                <i class="fas fa-check"></i>
              </button>
              <button class="action-btn cancel" onclick="updateStatus(${app.id}, 'annule')">
                <i class="fas fa-times"></i>
              </button>
            ` : ''}
            <button class="action-btn delete" onclick="deleteAppointment(${app.id})">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  // --- Render callbacks table ---
  function renderCallbacks() {
    const tbody = document.getElementById('callbacks-body');

    if (callbacks.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align: center; color: #666;">Aucun rappel demandé</td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = callbacks.map(cb => `
      <tr data-id="${cb.id}">
        <td>${formatDate(cb.created_at)}</td>
        <td>${cb.nom || 'Anonyme'}</td>
        <td><a href="tel:${cb.telephone}" style="color: var(--secondary-color);">${cb.telephone}</a></td>
        <td>${formatMotif(cb.motif)}</td>
        <td><span class="status-badge status-${cb.statut}">${formatCallbackStatut(cb.statut)}</span></td>
        <td>
          <div class="action-buttons">
            <a href="tel:${cb.telephone}" class="action-btn call" title="Appeler">
              <i class="fas fa-phone"></i>
            </a>
            ${cb.statut === 'en_attente' ? `
              <button class="action-btn confirm" onclick="updateCallbackStatus(${cb.id}, 'rappelle')">
                <i class="fas fa-check"></i>
              </button>
            ` : ''}
            <button class="action-btn delete" onclick="deleteCallback(${cb.id})">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  // --- Update appointment stats ---
  function updateStats() {
    const enAttente = appointments.filter(a => a.statut === 'en_attente').length;
    const confirmes = appointments.filter(a => a.statut === 'confirme').length;
    const annules = appointments.filter(a => a.statut === 'annule').length;

    document.getElementById('stat-en-attente').textContent = enAttente;
    document.getElementById('stat-confirmes').textContent = confirmes;
    document.getElementById('stat-annules').textContent = annules;
    document.getElementById('stat-total').textContent = appointments.length;
  }

  // --- Update callback stats ---
  function updateCallbackStats() {
    const enAttente = callbacks.filter(c => c.statut === 'en_attente').length;
    const rappeles = callbacks.filter(c => c.statut === 'rappelle').length;

    document.getElementById('callback-en-attente').textContent = enAttente;
    document.getElementById('callback-rappeles').textContent = rappeles;
    document.getElementById('callback-total').textContent = callbacks.length;
  }

  // --- Filter buttons ---
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      currentFilter = this.dataset.filter;
      renderAppointments();
    });
  });

  // --- View appointment details ---
  window.viewAppointment = function(id) {
    const app = appointments.find(a => a.id === id);
    if (!app) return;

    const modalBody = document.getElementById('modal-body');
    modalBody.innerHTML = `
      <p><strong>Nom:</strong> ${app.nom} ${app.prenom}</p>
      <p><strong>Téléphone:</strong> ${app.telephone}</p>
      <p><strong>Email:</strong> ${app.email}</p>
      <p><strong>Date RDV:</strong> ${app.date_rdv || 'Non spécifiée'}</p>
      <p><strong>Heure RDV:</strong> ${app.heure_rdv || 'Non spécifiée'}</p>
      <p><strong>Statut:</strong> ${formatStatut(app.statut)}</p>
      <p><strong>Message:</strong><br>${app.message || 'Aucun message'}</p>
      <p><strong>Créé le:</strong> ${formatDate(app.created_at)}</p>
    `;

    document.getElementById('modal').classList.add('active');
  };

  // --- Update appointment status ---
  window.updateStatus = async function(id, newStatut) {
    if (!confirm('Confirmer cette action ?')) return;

    try {
      const response = await fetch(`/api/appointments/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ statut: newStatut })
      });

      if (response.ok) {
        const app = appointments.find(a => a.id === id);
        if (app) app.statut = newStatut;
        renderAppointments();
        updateStats();
      } else {
        alert('Erreur lors de la mise à jour');
      }
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur de connexion');
    }
  };

  // --- Update callback status ---
  window.updateCallbackStatus = async function(id, newStatut) {
    if (!confirm('Marquer comme rappelé ?')) return;

    try {
      const response = await fetch(`/api/callbacks/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ statut: newStatut })
      });

      if (response.ok) {
        const cb = callbacks.find(c => c.id === id);
        if (cb) cb.statut = newStatut;
        renderCallbacks();
        updateCallbackStats();
      } else {
        alert('Erreur lors de la mise à jour');
      }
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur de connexion');
    }
  };

  // --- Delete appointment ---
  window.deleteAppointment = async function(id) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce rendez-vous ?')) return;

    try {
      const response = await fetch(`/api/appointments/${id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        appointments = appointments.filter(a => a.id !== id);
        renderAppointments();
        updateStats();
      } else {
        alert('Erreur lors de la suppression');
      }
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur de connexion');
    }
  };

  // --- Delete callback ---
  window.deleteCallback = async function(id) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce rappel ?')) return;

    try {
      const response = await fetch(`/api/callbacks/${id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        callbacks = callbacks.filter(c => c.id !== id);
        renderCallbacks();
        updateCallbackStats();
      } else {
        alert('Erreur lors de la suppression');
      }
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur de connexion');
    }
  };

  // --- Close modal ---
  document.querySelector('.modal-close').addEventListener('click', function() {
    document.getElementById('modal').classList.remove('active');
  });

  document.getElementById('modal').addEventListener('click', function(e) {
    if (e.target === this) {
      this.classList.remove('active');
    }
  });

  // --- Helper: Format date ---
  function formatDate(dateString) {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  // --- Helper: Format statut ---
  function formatStatut(statut) {
    const formats = {
      'en_attente': 'En attente',
      'confirme': 'Confirmé',
      'annule': 'Annulé'
    };
    return formats[statut] || statut;
  }

  // --- Helper: Format callback motif ---
  function formatMotif(motif) {
    const motifs = {
      'urgence': '🚨 Urgence pénale',
      'conseil': '💼 Conseil juridique',
      'rdv': '📅 Prendre RDV',
      'autre': '📝 Autre'
    };
    return motifs[motif] || motif;
  }

  // --- Helper: Format callback statut ---
  function formatCallbackStatut(statut) {
    const formats = {
      'en_attente': 'À rappeler',
      'rappelle': 'Rappelé'
    };
    return formats[statut] || statut;
  }

  // --- Initial load ---
  loadAppointments();
  loadCallbacks();

  // --- Auto-refresh every 30 seconds ---
  setInterval(loadAppointments, 30000);
  setInterval(loadCallbacks, 30000);
});
