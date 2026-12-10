const Request = require('../models/Request');
const User = require('../models/User');
const Dog = require('../models/Dog');
const mongoose = require('mongoose');


exports.createRequest = async (req, res) => {
    try {
        const {
            owner,
            service,
            price,
            availability: { day, hour, numberOfHours },
            dogId,
            description,
            location
        } = req.body;

        console.log('Request received:', req.body);

        // Validate the owner
        let ownerId;
        if (mongoose.Types.ObjectId.isValid(owner)) {
            ownerId = new mongoose.Types.ObjectId(owner); // Correct usage of ObjectId
        } else {
            return res.status(400).json({ message: 'Invalid owner ID format' });
        }

        const user = await mongoose.model('User').findById(ownerId);
        console.log('Owner:', user);

        if (!user || user.role !== 'owner') {
            return res.status(400).json({ message: 'Only owners can create requests' });
        }

        // Validate the dog belongs to the owner
        const dog = await mongoose.model('Dog').findById(dogId);
        console.log('Dog:', dog);
        if (!dog || dog.owner.toString() !== ownerId.toString()) {
            return res.status(400).json({ message: 'Dog must belong to the request owner' });
        }

        // Create the request
        const newRequest = new Request({
            owner: ownerId,
            service: service,
            dog: dogId,
            price: price,
            availability: { day, hour, numberOfHours },
            description: description,
            location: location
        });
        console.log('Request created:', newRequest);

        // Save the request
        await newRequest.save();

        // Link the request to the owner in the User collection
        user.requests = user.requests || [];
        user.requests.push(newRequest._id);
        await user.save();
        console.log('Owner updated with new request:', user);

        res.status(201).json(newRequest);  // Respond with the created request
    } catch (error) {
        res.status(500).json({ message: error.message });  // Handle errors
    }
};

exports.getRecentRequests = async (req, res) => {
  try {
    const today = new Date();
    const formattedToday = today.toISOString().split('T')[0]; // Format date as 'YYYY-MM-DD'

    // Query to find offers with availability day >= today
    const recentRequests = await Request.find({ 
      'availability.day': { $gte: formattedToday } 
    })
    .populate({ path: 'owner', select: 'name phonenumber'}); // Populate only the sitter's name

    res.status(200).json(recentRequests);
} catch (error) {
    console.error('Error fetching recent requests:', error);
    res.status(500).json({ message: 'Failed to fetch recent requests', error: error.message });
}
     };