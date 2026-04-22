const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const DB_PATH = path.join(__dirname, 'appointments.db');

let db;

function initDB() {
  return new Promise((resolve, reject) => {
    db = new sqlite3.Database(DB_PATH, (err) => {
      if (err) {
        reject(err);
        return;
      }
      console.log('Connecté à la base de données SQLite');

      // Create appointments table
      db.run(`
        CREATE TABLE IF NOT EXISTS appointments (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          nom TEXT NOT NULL,
          prenom TEXT NOT NULL,
          telephone TEXT NOT NULL,
          email TEXT NOT NULL,
          message TEXT,
          date_rdv TEXT,
          heure_rdv TEXT,
          statut TEXT DEFAULT 'en_attente',
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (err) => {
        if (err) {
          reject(err);
          return;
        }
        console.log('Table appointments prête');

        // Create callbacks table (rappels rapides)
        db.run(`
          CREATE TABLE IF NOT EXISTS callbacks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nom TEXT,
            telephone TEXT NOT NULL,
            motif TEXT DEFAULT 'autre',
            statut TEXT DEFAULT 'en_attente',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
        `, (err) => {
          if (err) {
            reject(err);
            return;
          }
          console.log('Table callbacks prête');
          resolve(db);
        });
      });
    });
  });
}

function getDB() {
  return db;
}

module.exports = { initDB, getDB };
