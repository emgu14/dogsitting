const express = require('express');
const router = express.Router();
const ownerAuth = require('../middleware/ownerAuth');
const sitterAuth = require('../middleware/sitterAuth');
const {
    createBooking,
    getOwnerBookings,
    getSitterBookings,
    getBookingById,
    updateBookingStatus,
    cancelBooking
} = require('../controllers/bookingController');

// Owner routes
router.post('/', ownerAuth, createBooking);
router.get('/owner', getOwnerBookings);
router.post('/:bookingId/cancel', ownerAuth, cancelBooking);

// Sitter routes
router.get('/sitter', getSitterBookings);
router.put('/:bookingId/status', sitterAuth, updateBookingStatus);

// Shared routes
router.get('/:bookingId', ownerAuth, getBookingById);

module.exports = router; 