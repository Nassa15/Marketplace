require('dotenv').config();                           // Charger .env en premier
const express = require('express');
const cors = require('cors');
const http = require('http');
const userRoutes = require('./routes/userRoute');
const voitureRoutes = require('./routes/voitureRoute');

const app = express();
const db = require('./config/db.js');                // Connexion à la base de données

// === MIDDLEWARES ===
app.use(cors({ origin: '*' }));                       // Ajuste l'origine en prod
app.use(express.json());                              // JSON parser

app.use('/uploads', express.static('uploads'));       // Servir les fichiers statiques


app.use('/api/users', userRoutes);
app.use('/api/voiture', voitureRoutes); // Route pour les voitures

app.listen(5000, () => {
  console.log('✅ Serveur lancé sur le port 5000');
});
