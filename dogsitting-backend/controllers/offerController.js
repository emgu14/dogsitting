const mongoose = require('mongoose');
const User = require('../models/User');
const Offer = require('../models/Offer'); 

const createOffer = async (req, res) => {
    try {
      const {
        sitter,
        service,
        price,
        availability: { day, hour, numberOfHours },
        description,
        location
      } = req.body;
  
      // Validate sitter ID and role
      if (!sitter) {
        return res.status(400).json({ message: 'Sitter ID is required' });
      }
  
      let sitterId;
      if (mongoose.Types.ObjectId.isValid(sitter)) {
        sitterId = new mongoose.Types.ObjectId(sitter); // Correct usage of ObjectId
      } else {
        return res.status(400).json({ message: 'Invalid Sitter ID format' });
      }
  
      const user = await mongoose.model('User').findById(sitterId);
  
      if (!user || user.role !== 'sitter') {
        return res.status(400).json({ message: 'Only sitters can create offers or sitter not found' });
      }
      // Create and save the offer
      const offer = new Offer({
        sitter,
        service,
        price,
        availability: { day, hour, numberOfHours },
        description,
        location
      });
  
      await offer.save();
  
      // Link the offer to the sitter in the User collection
      user.offers = user.offers || [];
      user.offers.push(offer._id); // Assuming `offers` is an array field in the User schema
      await user.save();
  
    //   // Generate token for the sitter
    //   const token = generateToken(user);
  
      res.status(201).json({
        message: 'Offer created successfully',
        // token,
        sitterId: user._id,
        offer
      });
    } catch (error) {
      console.error('Error creating offer:', error);
      res.status(500).json({ message: error.message });
    }
  };
  



const getRecentOffers = async (req, res) => {
  try {
    const today = new Date();
    const formattedToday = today.toISOString().split('T')[0]; // Format date as 'YYYY-MM-DD'

    // Query to find offers with availability day >= today
    const recentOffers = await Offer.find({ 
      'availability.day': { $gte: formattedToday } 
    })
    .populate({ path: 'sitter', select: 'name phonenumber' }); // Populate only the sitter's name

    res.status(200).json(recentOffers);
} catch (error) {
    console.error('Error fetching recent offers:', error);
    res.status(500).json({ message: 'Failed to fetch recent offers', error: error.message });
}
     };
    

module.exports = {
    createOffer,
    getRecentOffers
};
