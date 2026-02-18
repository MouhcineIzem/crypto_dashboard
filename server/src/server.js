import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import cryptoRoutes from "./routes/crypto.routes.js";



dotenv.config();


const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});




app.use('/api/crypto', cryptoRoutes);

app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        message: 'Server is running',
        timestamp: new Date().toISOString()
    });
});

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

app.use((err, req, res, next) => {
    console.error('Server error:', err);
    res.status(500).json({
        success: false,
        message: 'Internal server error',
    });
});

app.listen(PORT, () => {
    console.log(`
🚀 Server running on http://localhost:${PORT}
📊 API endpoints available:
   - GET  /api/crypto/top
   - GET  /api/crypto/details/:id
   - GET  /api/crypto/history/:id
   - GET  /api/crypto/trending
   - GET  /api/crypto/search?q=bitcoin
  `);
});



