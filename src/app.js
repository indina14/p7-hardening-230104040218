require('dotenv').config(); // Load konfigurasi .env [cite: 52, 20]
const express = require('express');
const helmet = require('helmet'); // Security headers [cite: 54, 17]
const cors = require('cors'); // Pembatasan origin [cite: 55, 17]
const morgan = require('morgan'); // HTTP Request logger [cite: 56, 18]
const rateLimit = require('express-rate-limit'); // Pencegah DDoS [cite: 57, 17]

const app = express();

// Middleware dasar untuk membaca JSON
app.use(express.json());

// 1. Middleware Keamanan [cite: 61]
app.use(helmet()); 
app.use(cors({ origin: 'http://localhost:5173' })); 

// 2. Logging (Mencatat setiap request ke terminal) [cite: 64]
app.use(morgan("combined")); 

// 3. Rate Limiter (Membatasi request agar tidak spam) [cite: 66]
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 menit [cite: 68]
    max: 100, // Maksimal 100 request [cite: 69]
    message: { 
        status: "fail", 
        message: "Terlalu banyak request, coba lagi nanti." 
    } 
});
app.use(limiter); 

// --- ROUTE AREA ---

// 4. Resource Utama (Orders dari UTS) [cite: 73]
const ordersRoutes = require('./routes/orders.routes.js'); 
app.use('/api/orders', ordersRoutes); 

// 5. Monitoring Endpoint (Health Check) 
app.get('/api/health', (req, res) => { 
    res.json({ 
        status: "ok", 
        timestamp: new Date().toISOString() 
    });
});

// 7. Info Endpoint (Metadata API & Identitas) 
app.get('/api/info', (req, res) => {
    res.json({
        status: "success",
        message: "Informasi Service API",
        data: {
            resource: "Orders",
            nim: "230104040218",
            nama: "Indina Nor Azizah", // Ganti dengan nama asli Anda
            description: "API Hardening: Security, Logging, and Monitoring"
        }
    });
});

// --- END ROUTE AREA ---

// 6. Global Error Handler (Wajib paling bawah agar menangkap semua error) [cite: 80, 82]
const errorHandler = require('./middlewares/errorHandler'); 
app.use(errorHandler); 

// Start Server 
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});