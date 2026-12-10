const mongoose = require('mongoose');
const Dog = require('../models/Dog');


const getOwnerDogs = async (req, res) => {
    try {
        // Get ownerId from the request directly
        const ownerId = req.params.owner || req.query.owner;

        console.log('Owner ID from request:', ownerId);

        // Validate if ownerId is a valid ObjectId
        if (!mongoose.Types.ObjectId.isValid(ownerId)) {
            console.error('Invalid ObjectId:', ownerId);
            return res.status(400).json({ message: 'Invalid user ID format' });
        }

        // Fetch dogs for the given ownerId
        const dogs = await Dog.find({ owner: ownerId })
            .select('name breed age size specialNeeds');

        if (dogs.length === 0) {
            console.log('No dogs found for this owner.');
            return res.status(404).json({ message: 'No dogs found for this owner.' });
        }

        console.log('Dogs found:', dogs);
        res.json(dogs);
    } catch (error) {
        console.error('Error fetching dogs:', error);
        res.status(500).json({ message: error.message });
    }
};
const addDog = async (req, res) => {
    try {
        const { owner, name, breed, age, size, specialNeeds } = req.body;

        if (!mongoose.Types.ObjectId.isValid(owner)) {
            return res.status(400).json({ message: 'Invalid owner ID format' });
        }

        if (!name || !breed || !age || !size) {
            return res.status(400).json({ message: 'All required fields must be provided' });
        }

        const newDog = new Dog({
            owner,
            name,
            breed,
            age,
            size,
            specialNeeds: specialNeeds || false
        });

        const savedDog = await newDog.save();
        res.status(201).json(savedDog);
    } catch (error) {
        console.error('Error adding dog:', error);
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getOwnerDogs,
    addDog
};