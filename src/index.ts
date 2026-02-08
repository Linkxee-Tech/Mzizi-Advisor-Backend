import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db';

import metaRoutes from './routes/meta';
import profileRoutes from './routes/profiles';
import insightRoutes from './routes/insights';
import chatRoutes from './routes/chat';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to Database
connectDB();

// Routes
app.use('/api/meta', metaRoutes);
app.use('/api/profiles', profileRoutes);
app.use('/api/insights', insightRoutes);
app.use('/api/chat', chatRoutes);

app.get('/', (req, res) => {
    res.send('Mzizi Backend API is running');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
