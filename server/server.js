import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import activityRoutes from './routes/activityRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

// Muhit o'zgaruvchilarini yuklash
dotenv.config();

// MongoDB ga ulanish
connectDB();

const app = express();

// Middleware
app.use(cors({
    origin: process.env.NODE_ENV === 'production'
        ? 'https://yourdomain.com'
        : 'http://localhost:5173',
    credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// API routelar
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/activities', activityRoutes);
app.use('/api/admin', adminRoutes);

// Sog'liq tekshiruvi
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'LUMA API ishlayapti',
        timestamp: new Date().toISOString(),
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ message: `${req.originalUrl} topilmadi` });
});

// Global xatolik handler
app.use((err, req, res, next) => {
    console.error('❌ Xatolik:', err.stack);

    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        message: err.message || 'Server xatoligi',
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    });
});

// Serverni ishga tushirish
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 LUMA server ${PORT}-portda ishlayapti`);
    console.log(`📡 Muhit: ${process.env.NODE_ENV || 'development'}`);
});
