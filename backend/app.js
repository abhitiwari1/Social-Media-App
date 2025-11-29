import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';


dotenv.config();

const PORT = process.env.PORT || 5000;

const app = express();

app.use(cors());

app.use(express.json());

import postRoutes from './routes/post.routes.js';
import userRoutes from './routes/user.routes.js';

app.use(postRoutes);
app.use(userRoutes);
app.use(express.static("uploads"));

const start = async () => {
    const connectToDB = await mongoose.connect(process.env.MONGO_URL);

    if (connectToDB) {
        console.log('Connected to MongoDB');
    }

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    })
}

start();