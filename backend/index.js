import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { dbConfig } from './config/db.config.js';

const app = express();
dotenv.config();

app.use(cors({
    origin: "",
    credentials: true
}));

const port = process.env.PORT || 5000;
app.listen(port, () => {
    dbConfig();
    console.log(`server is listen at : ${port}`);
});