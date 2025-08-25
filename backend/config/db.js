const mysql = require('mysql2'); // Importe le module MySQL
const dotenv = require('dotenv'); // Charge les variables d’environnement

dotenv.config(); // Charge les valeurs du fichier `.env`

const db = mysql.createPool({
  host: process.env.DB_HOST,     // Récupère l’hôte de la base de données depuis `.env`
  user: process.env.DB_USER,     // Nom d’utilisateur MySQL
  password: process.env.DB_PASS, // Mot de passe MySQL
  database: process.env.DB_NAME, // Nom de la base de données
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  connectTimeout: 10000 // 10 seconds timeout
});

// Test de connexion simple
db.getConnection((err, connection) => {
  if (err) {
    console.error('Erreur de connexion à MySQL:', err);
    return;
  }
  console.log('Connecté à MySQL');
  connection.release(); // Très important : libère la connexion après test
});

module.exports = db; // Exporte l'objet `db` pour pouvoir l'utiliser ailleurs
