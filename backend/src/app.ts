import dotenv from 'dotenv';
dotenv.config();

import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import admissionRoutes from './routes/admissionRoutes';
import appointmentRoutes from './routes/appointmentRoutes';
import authRoutes from './routes/authRoutes';
import billingRoutes from './routes/billingRoutes';
import dashboardRoutes from './routes/dashboardRoutes';
import patientRoutes from './routes/patientRoutes';
import pharmacyRoutes from './routes/pharmacyRoutes';

const app = express();

// ==========================================
// 🛡️ Global Middlewares
// ==========================================
app.use(helmet()); // Security headers
app.use(cors()); // Enable CORS for mobile app

// Log raw body for debugging JSON parse errors
app.use(express.text({ type: 'application/json' }));
app.use((req, res, next) => {
    if (req.method === 'POST') {
        console.log(`📥 Incoming ${req.method} to ${req.url}`);
        console.log(`📦 Raw Body: [${req.body}]`);
        // Re-parse it for the rest of the app
        try {
            req.body = JSON.parse(req.body);
        } catch (err: any) {
            console.error('❌ Failed to parse JSON in middleware:', err.message);
        }
    }
    next();
});

app.use(morgan('dev')); // Logger

// ==========================================
// 🚦 API Routes
// ==========================================
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/patients', patientRoutes);
app.use('/api/v1/appointments', appointmentRoutes);
app.use('/api/v1/admissions', admissionRoutes);
app.use('/api/v1/billing', billingRoutes);
app.use('/api/v1/pharmacy', pharmacyRoutes);
app.use('/api/v1/dashboard', dashboardRoutes);

app.get('/api/v1/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'HIS Backend System is up and running!',
    });
});

// ==========================================
// 🚨 Global Error Handler
// ==========================================
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error(err.stack);
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';

    res.status(statusCode).json({
        success: false,
        message,
        error: process.env.NODE_ENV === 'development' ? err : {},
    });
});

export default app;
