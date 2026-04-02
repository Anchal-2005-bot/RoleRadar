import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { rateLimit } from 'express-rate-limit';

import authRoutes from './routes/auth.js';
import analyzeRoutes from './routes/analyze.js';
import featuresRoutes from './routes/features.js';
import uploadRoutes from './routes/upload.js';
import { errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const app: Express = express();

// Security and utility middlewares
const allowedOrigins = (process.env.ALLOWED_ORIGINS || 'http://localhost:5173,https://roleradar.vercel.app').split(',');
app.use(cors({
  origin: allowedOrigins,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'), // 15 mins default
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '50'),
  message: 'Too many requests mapping the cosmos. Space out your queries!',
});
app.use('/api', limiter);

// Routes
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'RoleRadar Backend mapping coordinates: ONLINE' });
});

app.use('/api/auth', authRoutes);
app.use('/api/analyze', analyzeRoutes);
app.use('/api/features', featuresRoutes);
app.use('/api/upload', uploadRoutes);

// Error Handling Middlewares
app.use(errorHandler);

export default app;
