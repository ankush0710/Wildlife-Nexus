import express from 'express';
import cors from 'cors';
import { wildlifeRouter } from './src/Routes/wildlife.route.js';

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URI || "http://localhost:5173",
    credentials: true
}));

app.use(express.json());

// Health check route 
app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: "Wildlife Nexus Backend is running"
    })
});

// ==================== Register all routes here =================== //

// 1. wildlife route -> to get all wildlife data and searched data 
app.use('/', wildlifeRouter);

export default app;