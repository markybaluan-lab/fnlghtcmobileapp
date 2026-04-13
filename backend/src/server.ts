console.log('🚀 API STARTING...');
console.log(`📡 Initial Environment PORT: ${process.env.PORT}`);
if (!process.env.DATABASE_URL) {
    console.error('❌ DATABASE_URL is not defined in initial environment!');
} else {
    const obscuredUrl = process.env.DATABASE_URL.replace(/:.*@/, ':****@');
    console.log(`🔗 Initial Database URL: ${obscuredUrl}`);
}

import app from './app';

const PORT = process.env.PORT || 5000;

app.listen(PORT as number, '0.0.0.0', () => {
    console.log(`🚀 HIS Backend Server running on port ${PORT}`);
    console.log(`🌍 Health Check: http://localhost:${PORT}/api/v1/health`);
});
