const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE,
    auth: {
        user: process.env.EMAIL_USERNAME,
        pass: process.env.EMAIL_PASSWORD
    }
});

const notificationService = {
    async sendEmail(to, subject, text) {
        try {
            await transporter.sendMail({
                from: process.env.EMAIL_USERNAME,
                to,
                subject,
                text
            });
            return true;
        } catch (error) {
            console.error('Email error:', error);
            return false;
        }
    },

    async sendBookingConfirmation(booking, user) {
        const subject = 'Booking Confirmation';
        const text = `Your booking has been confirmed for ${booking.service} 
            starting on ${booking.startDate}. Total price: $${booking.totalPrice}`;
        
        return this.sendEmail(user.email, subject, text);
    }
};

module.exports = notificationService; 