const User = require('../models/userModel.js'); // Importe le modèle User
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const dotenv = require('dotenv'); // Charge les variables d’environnement
const decode = require('jsonwebtoken/decode.js');



exports.getAllUsers = (req, res) => {
    User.getAll((err, results) => {
        if (err) return res.status(500).json({ error: err.message }); // En cas d’erreur
        res.json(results); 
    });
};


exports.getUserById = (req, res) => {
    User.getById(req.params.id_user, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ message: 'Utilisateur non trouvé' });
        res.json(results[0]);
    });
};


exports.register = (req, res) => {
    const { email, password, role, nom, prenom } = req.body;

    if (!nom || !email || !password) { 
        return res.status(400).json({ message: "Tous les champs sont obligatoires !" });
    }

    User.create({ email, password, role,nom, prenom }, (err, results) => {
        if (err) res.status(500).json(err);
        else res.json({ message: "Utilisateur ajouté", id: results.insertId });
    });
};


exports.updateUser = (req, res) => {
    const updatedUser = req.body;
    User.update(req.params.id_user, updatedUser, (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Utilisateur mis à jour' });
    });
};


exports.deleteUser = (req, res) => {
    User.delete(req.params.id_user, (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Utilisateur supprimé' });
    });
};






exports.loginUser = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "Tous les champs sont obligatoires !" });
    }

    User.login(email, password, (err, results) => {
        if (err) return res.status(500).json(err);
        const user = results[0];
        const id = user.id_user;


        const token = jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: 300 })
        if (results.length > 0) {
            return res.json({
                Login: true, token, user: {
                    id: user.id_user,
                    nom: user.nom,
                    email: user.email,
                    password:user.password,
                    role:user.role,
                    prenom:user.prenom
                    
                }
            });
        } else {
            return res.status(401).json({ success: false, message: "Email ou mot de passe incorrect" });
        }

    });
};

