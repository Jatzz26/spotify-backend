const express = require('express');
const authcontroller = require('../controllers/auth.controller');
const router = express.Router();


// Register a new user
router.post('/register', authcontroller.registerUser);

// Login a user
router.post('/login', authcontroller.loginUser);


module.exports = router;