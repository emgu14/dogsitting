const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        validate: {
            validator: async function(userId) {
                const user = await mongoose.model('User').findById(userId);
                return user && user.role === 'owner';
            },
            message: 'Only owners can create requests'
        }
    },
    service: {
        type: String,
        enum: ['walking', 'sitting'],
        required: true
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
            message: 'Dog must belong to the request owner'
        }
    },
      price: {
        type: Number,
        required: true
      },
      availability: {
        day: {
          type: String,
          required: true // Assuming you want to require a day
        },
        hour: {
          type: String,
          required: true // Assuming you want to require an hour
        },
        numberOfHours: {
          type: Number,
          required: true // Assuming you want to require the number of hours
        }
      },
    description: String,
    price: {
        type: Number,
        required: true
    },
    location: {
        type: String,
        required: true
    }
}, {
    timestamps: true,
    collection: 'requests'
});

// Validate dates
requestSchema.pre('save', function(next) {
    if (this.startDate >= this.endDate) {
        throw new Error('End date must be after start date');
    }
    next();
});

module.exports = mongoose.model('Request', requestSchema); 





























