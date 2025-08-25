
const express = require('express');
const router = express.Router();
const userController = require('../controller/userController.js');

router.get('/user', userController.getAllUsers); 
router.get('/recuperer/:id_user', userController.getUserById); 
router.post('/ajou', userController.register); 

router.put('/update/:id_user', userController.updateUser); 
router.delete('/delete/:id_user', userController.deleteUser); 
router.post('/login', userController.loginUser); 


module.exports = router;