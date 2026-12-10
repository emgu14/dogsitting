const mongoose = require('mongoose');

const offerSchema = new mongoose.Schema({
  sitter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    validate: {
      validator: async function(userId) {
        const user = await mongoose.model('User').findById(userId);
        return user && user.role === 'sitter';
      },
      message: 'Only sitters can create offers'
    }
  },
  service: {
    type: String,
    enum: ['walking', 'sitting'],
    required: true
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
  description: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active'
  }
}, {
  timestamps: true,
  collection: 'offers'
});


module.exports = mongoose.model('Offer', offerSchema);