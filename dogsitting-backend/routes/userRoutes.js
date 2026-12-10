const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
    getUserNamesByIds,
    registerOwner,
    getUserProfile, 
    registerSitter,
    loginOwner,
    loginSitter
} = require('../controllers/userController');




router.get('/profile/:id', getUserProfile);
router.post('/addowner',registerOwner)
router.post('/addsitter',registerSitter)
router.post('/loginowner',loginOwner);
router.post('/loginsitter',loginSitter);
router.post('/names', getUserNamesByIds);

module.exports = router;