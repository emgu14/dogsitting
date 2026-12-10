const request = require('supertest');
const app = require('../../server');
const mongoose = require('mongoose');
const { expect } = require('chai');
const jwt = require('jsonwebtoken');

describe('Review API', () => {
    let token;
    let bookingId;

    before(async () => {
        // Setup test user and token
        const user = {
            id: mongoose.Types.ObjectId(),
            role: 'owner'
        };
        token = jwt.sign(user, process.env.JWT_SECRET);
        
        // Create test booking
        const booking = await Booking.create({
            owner: user.id,
            sitter: mongoose.Types.ObjectId(),
            startDate: new Date(),
            endDate: new Date(),
            service: 'sitting',
            totalPrice: 100
        });
        bookingId = booking._id;
    });

    describe('POST /api/reviews/:bookingId', () => {
        it('should create new review', async () => {
            const res = await request(app)
                .post(`/api/reviews/${bookingId}`)
                .set('Authorization', `Bearer ${token}`)
                .send({
                    rating: 5,
                    comment: 'Excellent service!'
                });

            expect(res.status).to.equal(201);
            expect(res.body).to.have.property('rating', 5);
            expect(res.body).to.have.property('comment', 'Excellent service!');
        });
    });
}); 