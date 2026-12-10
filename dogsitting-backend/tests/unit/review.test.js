const mongoose = require('mongoose');
const Review = require('../../models/Review');
const { expect } = require('chai');

describe('Review Model Test', () => {
    before(async () => {
        await mongoose.connect(process.env.MONGODB_URI_TEST);
    });

    after(async () => {
        await mongoose.connection.close();
    });

    it('should create & save review successfully', async () => {
        const validReview = new Review({
            owner: mongoose.Types.ObjectId(),
            sitter: mongoose.Types.ObjectId(),
            booking: mongoose.Types.ObjectId(),
            rating: 5,
            comment: 'Great service!'
        });
        const savedReview = await validReview.save();
        
        expect(savedReview._id).to.exist;
        expect(savedReview.rating).to.equal(5);
        expect(savedReview.comment).to.equal('Great service!');
    });

    it('should fail to save review without required fields', async () => {
        const reviewWithoutRequired = new Review({
            comment: 'Test comment'
        });
        
        let err;
        try {
            await reviewWithoutRequired.save();
        } catch (error) {
            err = error;
        }
        
        expect(err).to.exist;
        expect(err.name).to.equal('ValidationError');
    });
}); 