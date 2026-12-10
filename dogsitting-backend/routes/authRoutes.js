const express = require('express');
const router = express.Router();
const {
    registerOwner,
    registerSitter,
    loginOwner,
    loginSitter,
} = require('../controllers/userController');

// Owner auth routes
router.post('/owner/register', registerOwner);
router.post('/owner/login', loginOwner);

// Sitter auth routes
router.post('/sitter/register', registerSitter);
router.post('/sitter/login', loginSitter);

module.exports = router; 