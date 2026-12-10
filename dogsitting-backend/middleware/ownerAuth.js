const jwt = require('jsonwebtoken');
const User = require('../models/User');

const ownerAuth = async (req, res, next) => {
    try {
        const token = req.header('Authorization').replace('Bearer ', '');
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findOne({ 
            _id: decoded.id, 
            role: 'owner' // Specifically check for owner role
        });

        if (!user) {
            throw new Error();
        }

        req.token = token;
        req.user = user;
        next();
    } catch (error) {
        res.status(401).json({ message: 'Please authenticate as an owner' });
    }
};

module.exports = ownerAuth; 