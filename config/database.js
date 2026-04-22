// Configuration de la base de données
// Le fichier de base de données sera créé automatiquement dans db/appointments.db

module.exports = {
  // Type de base de données
  type: 'sqlite',
  // Chemin vers la base de données (relatif au projet)
  path: './db/appointments.db'
};
