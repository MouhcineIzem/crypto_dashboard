export const logger = {
    info: (message, data) => {
        console.log(`ℹ️  ${message}`, data ? JSON.stringify(data, null, 2) : '');
    },
    error: (message, error) => {
        console.error(`❌ ${message}`, error?.message || error);
    },
    success: (message, data) => {
        console.log(`✅ ${message}`, data ? JSON.stringify(data, null, 2) : '');
    }
};