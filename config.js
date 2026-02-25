// Configuration for MEAN Stack Integration
// Set USE_BACKEND to true to use MongoDB backend, false to use localStorage

const APP_CONFIG = {
    // Toggle between backend API and localStorage
    USE_BACKEND: true, // Set to false to use localStorage mode
    
    // API Configuration
    API_BASE_URL: 'http://localhost:3000/api',
    
    // Feature flags
    ENABLE_AI_SECURITY: true,
    ENABLE_CURRENCY_EXCHANGE: true,
    ENABLE_MULTILINGUAL: true,
    
    // Session configuration
    SESSION_TIMEOUT: 120000, // 2 minutes in milliseconds
    SESSION_WARNING_TIME: 75000, // 1 minute 15 seconds
    
    // Transaction limits
    LIMITS: {
        withdraw: { min: 10, max: 1000 },
        deposit: { min: 10, max: 10000 },
        transfer: { min: 1, max: 5000 }
    }
};

// Make config globally available
window.APP_CONFIG = APP_CONFIG;
