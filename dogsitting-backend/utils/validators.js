const { check } = require('express-validator');

const userValidation = {
    register: [
        check('name').notEmpty().withMessage('Name is required'),
        check('email').isEmail().withMessage('Please include a valid email'),
        check('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
        check('role').isIn(['owner', 'sitter']).withMessage('Invalid role')
    ],
    
    login: [
        check('email').isEmail().withMessage('Please include a valid email'),
        check('password').exists().withMessage('Password is required')
    ]
};

const bookingValidation = [
    check('startDate').isISO8601().withMessage('Valid start date is required'),
    check('endDate').isISO8601().withMessage('Valid end date is required'),
    check('service').notEmpty().withMessage('Service is required')
];

module.exports = {
    userValidation,
    bookingValidation
}; 