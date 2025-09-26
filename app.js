import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import router from './router/router.js';
import { connectDB } from './db/db.js';

dotenv.config();
const app = express();
app.use(express.json());
app.use(router);

app.get("/", (req, res) => {
  res.json({
    status: "success",
    message: "EV Charging Management API Running",
    time: new Date(),
  });
});


// Start DB + Server
const startServer = async () => {
    try {
        await connectDB();
        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Error starting server:", error);
        process.exit(1);
    }
};

startServer();
