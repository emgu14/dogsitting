const express = require('express');
const router = express.Router();

const {
    addDog,
    getOwnerDogs
} = require('../controllers/dogController');

// Debug version - add console.log to check what's being imported
console.log('Controller functions:', { getOwnerDogs });


router.get('/:owner', getOwnerDogs);
router.post('/add/:owner', addDog);
module.exports = router; 