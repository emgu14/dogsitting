const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const paymentService = {
    async createPayment(amount, currency = 'usd') {
        try {
            const paymentIntent = await stripe.paymentIntents.create({
                amount: amount * 100, // Convert to cents
                currency
            });
            return paymentIntent;
        } catch (error) {
            throw new Error('Payment processing failed');
        }
    },

    async processRefund(paymentIntentId) {
        try {
            const refund = await stripe.refunds.create({
                payment_intent: paymentIntentId
            });
            return refund;
        } catch (error) {
            throw new Error('Refund processing failed');
        }
    }
};

module.exports = paymentService; 