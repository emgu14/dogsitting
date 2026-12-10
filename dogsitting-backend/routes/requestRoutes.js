const express = require('express');
const router = express.Router();
const requestController = require('../controllers/requestController');

// Debug log to check what's being imported
console.log('Imported controller functions:', requestController);


router.post('/addrequest',requestController.createRequest);
router.get('/recent',requestController.getRecentRequests);
 module.exports = router;