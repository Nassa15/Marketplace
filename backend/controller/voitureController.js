const Voiture = require('../models/voitureModel.js'); 



exports.getAllUsers = (req, res) => {
    Voiture.getAll((err, results) => {
        if (err) return res.status(500).json({ error: err.message }); 
        res.json(results); 
    });
};


exports.getUserById = (req, res) => {
    Voiture.getById(req.params.id_voiture, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ message: 'Utilisateur non trouvé' });
        res.json(results[0]);
    });
};

exports.register = (req, res) => {
   
    const { nom,image, annee,kilometrage, prix,electrique,disponible} = req.body;
   
    // console.log(req.body);

    if (!nom || !annee || !kilometrage) { 
        return res.status(400).json({ message: "Tous les champs sont obligatoires !" });
    }

  
        Voiture.create({ nom,  image, annee,kilometrage, prix,electrique,disponible }, (err, results) => {
        if (err) res.status(500).json(err);
        else res.json({ message: "Utilisateur ajouté", id: results.insertId });
    });
};

exports.updateUser = (req, res) => {
    const updatedUser = req.body;
    Voiture.update(req.params.id_voiture, updatedUser, (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Utilisateur mis à jour' });
    });
};

exports.deleteUser = (req, res) => {
    Voiture.delete(req.params.id_voiture, (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Utilisateur supprimé' });    });
};