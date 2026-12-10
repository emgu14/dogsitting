const helpers = {
    calculateBookingPrice(hourlyRate, startDate, endDate) {
        const hours = Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60));
        return hours * hourlyRate;
    },

    formatDate(date) {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    },

    generateBookingReference() {
        return 'BK-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    }
};

module.exports = helpers; 