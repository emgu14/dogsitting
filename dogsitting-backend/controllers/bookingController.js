const Booking = require('../models/Booking');
const Offer = require('../models/Offer');

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Private (Owner only)
const createBooking = async (req, res) => {
    try {
        const { offerId, dogId, startDate, endDate, specialInstructions } = req.body;

        // Find the offer
        const offer = await Offer.findById(offerId).populate('sitter');
        if (!offer || offer.status !== 'active') {
            return res.status(404).json({ message: 'Offer not found or inactive' });
        }

        // Calculate total price (could be based on duration and offer price)
        const duration = (new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24); // in days
        const totalPrice = duration * offer.price;

        const booking = await Booking.create({
            owner: req.user.id,
            offer: offerId,
            dog: dogId,
            startDate,
            endDate,
            totalPrice,
            specialInstructions
        });

        await booking.populate([
            { path: 'owner', select: 'name email' },
            { path: 'dog', select: 'name breed' },
            { path: 'offer', populate: { path: 'sitter', select: 'name email' }}
        ]);

        res.status(201).json(booking);
    } catch (error) {
        console.error('Error creating booking:', error);
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get owner's bookings
// @route   GET /api/bookings/owner
// @access  Private (Owner only)
const getOwnerBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ owner: req.user.id })
            .populate('dog', 'name breed')
            .populate({
                path: 'offer',
                populate: { path: 'sitter', select: 'name email' }
            })
            .sort({ createdAt: -1 });

        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get sitter's bookings (through offers)
// @route   GET /api/bookings/sitter
// @access  Private (Sitter only)
const getSitterBookings = async (req, res) => {
    try {
        // First get all offers by this sitter
        const offers = await Offer.find({ sitter: req.user.id });
        const offerIds = offers.map(offer => offer._id);

        // Then get all bookings for these offers
        const bookings = await Booking.find({ offer: { $in: offerIds } })
            .populate('owner', 'name email')
            .populate('dog', 'name breed')
            .populate('offer')
            .sort({ createdAt: -1 });

        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get booking by ID
// @route   GET /api/bookings/:bookingId
// @access  Private (Owner of booking)
const getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.bookingId)
            .populate('owner', 'name email')
            .populate('dog', 'name breed')
            .populate({
                path: 'offer',
                populate: { path: 'sitter', select: 'name email' }
            });

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        // Check if user is the owner of the booking
        if (booking.owner._id.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        res.json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update booking status (by sitter)
// @route   PUT /api/bookings/:bookingId/status
// @access  Private (Sitter only)
const updateBookingStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const booking = await Booking.findById(req.params.bookingId)
            .populate('offer');

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        // Verify the sitter is the one who created the offer
        if (booking.offer.sitter.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        booking.status = status;
        await booking.save();

        res.json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Cancel booking (by owner)
// @route   POST /api/bookings/:bookingId/cancel
// @access  Private (Owner only)
const cancelBooking = async (req, res) => {
    try {
        const { cancellationReason } = req.body;
        const booking = await Booking.findById(req.params.bookingId);

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        // Verify the owner is the one who created the booking
        if (booking.owner.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        booking.status = 'cancelled';
        booking.cancellationReason = cancellationReason;
        await booking.save();

        res.json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createBooking,
    getOwnerBookings,
    getSitterBookings,
    getBookingById,
    updateBookingStatus,
    cancelBooking
}; 