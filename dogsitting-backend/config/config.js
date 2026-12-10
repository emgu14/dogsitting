require('dotenv').config();

const config = {
    // Server Configuration
    env: process.env.NODE_ENV || 'development',
    port: process.env.PORT || 5000,
    frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',

    // Database Configuration
    mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/dogsitting',

    // JWT Configuration
    jwt: {
        secret: process.env.JWT_SECRET,
        expire: process.env.JWT_EXPIRE || '30d'
    },

    // Email Configuration
    email: {
        service: process.env.EMAIL_SERVICE || 'gmail',
        username: process.env.EMAIL_USERNAME,
        password: process.env.EMAIL_PASSWORD,
        backupEmail: process.env.BACKUP_EMAIL
    },

    // Stripe Configuration
    stripe: {
        secretKey: process.env.STRIPE_SECRET_KEY,
        publishableKey: process.env.STRIPE_PUBLISHABLE_KEY
    },

    // Cloudinary Configuration
    cloudinary: {
        cloudName: process.env.CLOUDINARY_CLOUD_NAME,
        apiKey: process.env.CLOUDINARY_API_KEY,
        apiSecret: process.env.CLOUDINARY_API_SECRET
    },

    // SMS Configuration
    twilio: {
        accountSid: process.env.TWILIO_ACCOUNT_SID,
        authToken: process.env.TWILIO_AUTH_TOKEN,
        phoneNumber: process.env.TWILIO_PHONE_NUMBER
    },

    // Rate Limiting
    rateLimit: {
        windowMs: process.env.RATE_LIMIT_WINDOW * 60 * 1000 || 15 * 60 * 1000, // Default 15 minutes
        max: process.env.RATE_LIMIT_MAX_REQUESTS || 100 // Default 100 requests per windowMs
    },

    // Admin Configuration
    admin: {
        email: process.env.ADMIN_EMAIL
    }
};

// Validation
const requiredConfigs = [
    'jwt.secret',
    'mongoUri',
    'email.username',
    'email.password',
    'stripe.secretKey',
    'cloudinary.cloudName',
    'cloudinary.apiKey'
];

const validateConfig = () => {
    const missingConfigs = requiredConfigs.filter(configPath => {
        const keys = configPath.split('.');
        let value = config;
        for (const key of keys) {
            value = value[key];
            if (!value) return true;
        }
        return false;
    });

    if (missingConfigs.length > 0) {
        throw new Error(`Missing required configurations: ${missingConfigs.join(', ')}`);
    }
};

// Only validate in production
if (config.env === 'production') {
    validateConfig();
}

module.exports = config; 