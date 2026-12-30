import dotenv from 'dotenv';
dotenv.config();

import app from './app.js';
import { dbConfig } from './src/config/db.config.js';

const port = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await dbConfig();
        app.listen(port, () => {
            console.log(`server running at port ${port}`);
        })

    } catch (error) {
        console.log("Failed to start server", error);
        process.exit(1);             //it stops program immediately if error occurs while connecting to database
    }
}

startServer();