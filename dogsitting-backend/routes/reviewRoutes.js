const express = require('express');
const router = express.Router();
const ownerAuth = require('../middleware/ownerAuth');
const {
    createReview,
    getSitterReviews,
    getOwnerReviews,
    updateReview,
    deleteReview
} = require('../controllers/reviewController');

// Public routes
router.get('/sitter/:sitterId', getSitterReviews);

// Owner-only routes
router.post('/sitter/:sitterId', ownerAuth, createReview);
router.put('/:reviewId', ownerAuth, updateReview);
router.delete('/:reviewId', ownerAuth, deleteReview);
router.get('/my-reviews', ownerAuth, getOwnerReviews);

module.exports = router; 