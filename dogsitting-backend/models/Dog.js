const mongoose = require('mongoose');

const dogSchema = new mongoose.Schema({
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        validate: {
            validator: async function(userId) {
                const user = await mongoose.model('User').findById(userId);
                return user && user.role === 'owner';
            },
            message: 'Only owners can have dogs'
        }
    },
    name: {
        type: String,
        required: true
    },
    breed: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    size: {
        type: String,
        enum: ['small', 'medium', 'large'],
        required: true
    },
    specialNeeds: String,
    medicalInfo: String
}, {
    timestamps: true,
    collection: 'dogs'
});

module.exports = mongoose.model('Dog', dogSchema); 
