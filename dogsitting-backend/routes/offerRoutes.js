const express = require('express');
const router = express.Router();
const sitterAuth = require('../middleware/sitterAuth');
const offerController = require('../controllers/offerController');

// Debug log to check what's being imported
console.log('Imported controller functions:', offerController);




router.get('/recent', offerController.getRecentOffers);
// Sitter-only routes
router.post('/addoffer',offerController.createOffer);

module.exports = router; 