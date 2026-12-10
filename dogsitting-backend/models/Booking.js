const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        validate: {
            validator: async function(userId) {
                const user = await mongoose.model('User').findById(userId);
                return user && user.role === 'owner';
            },
            message: 'Only owners can create bookings'
        }
    },
    offer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Offer',
        required: true,
        validate: {
            validator: async function(offerId) {
                const offer = await mongoose.model('Offer').findById(offerId);
                return offer && offer.status === 'active';
            },
            message: 'Booking must be for an active offer'
        }
    },
    dog: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Dog',
        required: true,
        validate: {
            validator: async function(dogId) {
                const dog = await mongoose.model('Dog').findById(dogId);
                return dog && dog.owner.toString() === this.owner.toString();
            },
            message: 'Dog must belong to the booking owner'
        }
    },
    startDate: {
        type: Date,
        required: true,
        validate: {
            validator: async function(startDate) {
                const offer = await mongoose.model('Offer').findById(this.offer);
                return startDate >= offer.availability.startDate;
            },
            message: 'Booking start date must be within offer availability'
        }
    },
    endDate: {
        type: Date,
        required: true,
        validate: {
            validator: async function(endDate) {
                const offer = await mongoose.model('Offer').findById(this.offer);
                return endDate <= offer.availability.endDate;
            },
            message: 'Booking end date must be within offer availability'
        }
    },
    status: {
        type: String,
        enum: ['pending', 'accepted', 'declined', 'completed', 'cancelled'],
        default: 'pending'
    },
    totalPrice: {
        type: Number,
        required: true
    },
    paymentStatus: {
        type: String,
        enum: ['pending', 'paid', 'refunded'],
        default: 'pending'
    },
    specialInstructions: String,
    cancellationReason: String
}, {
    timestamps: true,
    collection: 'bookings'  
});

// Validate dates
bookingSchema.pre('save', function(next) {
    if (this.startDate >= this.endDate) {
        throw new Error('End date must be after start date');
    }
    next();
});

// Validate status changes
bookingSchema.pre('save', function(next) {
    if (this.isModified('status')) {
        const validTransitions = {
            pending: ['accepted', 'declined', 'cancelled'],
            accepted: ['completed', 'cancelled'],
            declined: [],
            completed: [],
            cancelled: []
        };

        if (!validTransitions[this._original?.status]?.includes(this.status)) {
            throw new Error('Invalid status transition');
        }
    }
    next();
});

// Store original status for transition validation
bookingSchema.pre('save', function(next) {
    if (this.isNew) {
        this._original = { status: 'pending' };
    } else {
        this._original = this.toObject();
    }
    next();
});

// Virtual field to get sitter information through offer
bookingSchema.virtual('sitter', {
    ref: 'Offer',
    localField: 'offer',
    foreignField: '_id',
    justOne: true,
    autopopulate: true,
    options: { select: 'sitter' }
});

module.exports = mongoose.model('Booking', bookingSchema); 