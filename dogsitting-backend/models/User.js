const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true,
        },
        password: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            enum: ['owner', 'sitter', 'admin'],
            required: true,
        },
        address: {
            type: String,
            required: true,
        },
        phonenumber: {

            type: Number,
            required: true,

        },
        profilePicture: {
            type: String,
            default: 'default.jpg',
        },
        dogs: [
          {
              // Change this from ObjectId reference to an embedded document
              type: mongoose.Schema.Types.Mixed,  // Use Mixed to store any object
              validate: {
                  validator: function (dogs) {
                      // Ensure that the owner has at least one dog
                      return this.role !== 'owner' || (dogs && dogs.length >= 1);
                  },
                  message: 'Owner must have at least one dog',
              },
          },
       ],
        requests: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Request',
                required: false ,function () {
                    return this.role === 'owner';
                },
            },
        ],
        // Sitter-specific fields
        experience: {
            type: String,
            required: function () {
                return this.role === 'sitter';
            },
        },
        offers: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Offer',
                required:false, function () {
                return this.role === 'sitter';
                },
            },
        ],
        reviews: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Review',
                required:false, function () {
                    return this.role === 'sitter';
                },
            },
        ],
        bio: {
            type: String,
            required:false, function () {
                return this.role === 'sitter';
            },
        },
    },
    {
        timestamps: true,
        collection: 'users',
    }
);

module.exports = mongoose.model('User', userSchema);
