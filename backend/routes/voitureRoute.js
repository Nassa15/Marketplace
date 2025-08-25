const express = require('express');
const router = express.Router();
const voitureController = require('../controller/voitureController.js');
const multer = require('multer');
const path = require('path');

router.post('/ajout', voitureController.register);
router.get('/voir', voitureController.getAllUsers);
router.get('/:id_voiture', voitureController.getUserById);
router.put('/update/:id_voiture', voitureController.updateUser);
router.delete('/delete/:id_voiture', voitureController.deleteUser);

module.exports = router;