import express from 'express';
import { connectDB } from './config/db.js';
import apiRoutes from './api/index.js';
import bodyParser from 'body-parser';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(bodyParser.json());

connectDB();

app.use('/api', apiRoutes);

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || 'localhost';

app.listen(PORT, HOST, () => {
    console.log(`Server is running at HOST:${PORT}`);
});