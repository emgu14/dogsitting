const Review = require('../models/Review');
const Booking = require('../models/Booking');
const User = require('../models/User');

// @desc    Create new review
// @route   POST /api/reviews/:bookingId
// @access  Private
const createReview = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.bookingId);
        
        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        // Check if user is the owner of the booking
        if (booking.owner.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        // Check if review already exists
        const existingReview = await Review.findOne({ booking: req.params.bookingId });
        if (existingReview) {
            return res.status(400).json({ message: 'Review already exists for this booking' });
        }

        const { rating, comment } = req.body;

        const review = await Review.create({
            owner: req.user.id,
            sitter: booking.sitter,
            booking: booking._id,
            rating,
            comment
        });

        // Update sitter's average rating
        const sitterReviews = await Review.find({ sitter: booking.sitter });
        const averageRating = sitterReviews.reduce((acc, curr) => acc + curr.rating, 0) / sitterReviews.length;
        
        await User.findByIdAndUpdate(booking.sitter, {
            averageRating: Number(averageRating.toFixed(1))
        });

        res.status(201).json(review);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get sitter reviews
// @route   GET /api/reviews/sitter/:sitterId
// @access  Public
const getSitterReviews = async (req, res) => {
    try {
        const reviews = await Review.find({ sitter: req.params.sitterId })
            .populate('owner', 'name')
            .populate('booking', 'service startDate')
            .sort({ createdAt: -1 });
        
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get owner's reviews
// @route   GET /api/reviews/my-reviews
// @access  Private (Owner only)
const getOwnerReviews = async (req, res) => {
    try {
        const reviews = await Review.find({ owner: req.user.id })
            .populate('sitter', 'name')
            .populate('booking', 'service startDate')
            .sort({ createdAt: -1 });
        
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a review
// @route   PUT /api/reviews/:reviewId
// @access  Private (Owner only)
const updateReview = async (req, res) => {
    try {
        const review = await Review.findById(req.params.reviewId);
        
        if (!review) {
            return res.status(404).json({ message: 'Review not found' });
        }

        if (review.owner.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized to update this review' });
        }

        const { rating, comment } = req.body;
        
        const updatedReview = await Review.findByIdAndUpdate(
            req.params.reviewId,
            { rating, comment },
            { new: true, runValidators: true }
        );

        // Update sitter's average rating
        const sitterReviews = await Review.find({ sitter: review.sitter });
        const averageRating = sitterReviews.reduce((acc, curr) => acc + curr.rating, 0) / sitterReviews.length;
        
        await User.findByIdAndUpdate(review.sitter, {
            averageRating: Number(averageRating.toFixed(1))
        });

        res.json(updatedReview);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteReview = async (req, res) => {
    try {
        const { reviewId } = req.params;
        
        const review = await Review.findById(reviewId);
        if (!review) {
            return res.status(404).json({ message: 'Review not found' });
        }

        if (review.owner.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized to delete this review' });
        }

        await Review.findByIdAndDelete(reviewId);
        
        res.status(200).json({ message: 'Review deleted successfully' });
    } catch (error) {
        console.error('Error deleting review:', error);
        res.status(500).json({ message: 'Error deleting review' });
    }
};

module.exports = {
    createReview,
    getSitterReviews,
    getOwnerReviews,
    updateReview,
    deleteReview
}; 