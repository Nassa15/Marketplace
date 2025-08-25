const db = require('../config/db.js'); 


class Voiture {
    static getAll(callback) {
        db.query('SELECT * FROM voiture', callback);
    }

    static getById(id_voiture, callback) {
        db.query('SELECT * FROM voiture WHERE id_voiture = ?', [id_voiture], callback);
    }

    static create(user, callback) {

        db.query("INSERT INTO voiture ( nom, image, annee,kilometrage, prix,electrique,disponible) VALUES (?, ?, ?, ?, ?,?,?)",
            [user.nom, user.image, user.annee, user.kilometrage, user.prix, user.electrique, user.disponible], callback);

    }
    static update(id_voiture, user, callback) {
        db.query('UPDATE voiture SET nom = ?, annee = ?, kilometrage = ?, prix = ?, electrique = ?, disponible = ? WHERE id_voiture = ?',
            [user.nom, user.annee, user.kilometrage, user.prix, user.electrique, user.disponible, id_voiture], callback);
    }

    static delete(id_voiture, callback) {
        db.query('DELETE FROM voiture WHERE id_voiture = ?', [id_voiture], callback);
    }


}

module.exports = Voiture; 
