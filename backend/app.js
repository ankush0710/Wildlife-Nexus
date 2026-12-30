import express from 'express';
import cors from 'cors';
import { wildlifeRouter } from './src/Routes/wildlife.route.js';
import { programRouter } from './src/Routes/program.route.js';
import { joinTeamRouter } from './src/Routes/joinTeam.route.js';

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URI,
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

// 2. program route -> to get all program data, get the program by id, delete program by id
app.use('/', programRouter);

// 3. join our team route -> to submit all the user details through form and saved in the db
app.use('/', joinTeamRouter);
export default app;