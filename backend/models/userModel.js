const db = require('../config/db.js'); 
const bcrypt = require("bcrypt");


class User {
    
    static getAll(callback) {
        db.query('SELECT * FROM user', callback);
    }

    
    static getById(id_user, callback) {
        db.query('SELECT * FROM user WHERE id_user = ?', [id_user], callback);
    }

   
    static create(user, callback) {

        db.query("INSERT INTO user ( email, password, role,nom, prenom) VALUES (?, ?, ?, ?, ?)",
            [user.email, user.password, user.role, user.nom, user.prenom], callback);

    }
   
    static update(id_user, user, callback) {
        db.query('UPDATE user SET nom = ?, email = ?, password = ? WHERE id_user = ?', [user.nom, user.email, user.password, id_user], callback);
    }

    
    static delete(id_user, callback) {
        db.query('DELETE FROM user WHERE id_user = ?', [id_user], callback);
    }

    static login(email, password, callback) {
        db.query("SELECT * FROM user WHERE email = ? AND password = ?", [email, password], callback);
    }
}

module.exports = User; 
