import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { connectDb } from './config/db';
import { config } from './config/env';
import authRoutes from './routes/auth';
import requestRoutes from './routes/requests';
import { errorHandler } from './middleware/errorHandler';

const app = express();

// Security: Helmet with reasonable defaults
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"], // Allows inline scripts (common in dev)
      styleSrc: ["'self'", "'unsafe-inline'"],
    },
  },
}));

// CORS: Secure in dev, easy to extend to production
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  // Add your production frontend URL here later, e.g., 'https://yourdomain.com'
];

app.use(cors({
  origin: (origin, callback) => {
    // Allow non-browser tools (Postman, curl, mobile apps) and whitelisted origins
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true, // Useful if you add cookie-based auth later
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Body parsing with size limits (prevents DoS from huge payloads)
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.use(morgan('dev'));

// Rate limiting
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 200, // 200 requests per IP
    message: { error: 'Too many requests, please try again later.' },
    standardHeaders: true,
    legacyHeaders: false,
  })
);

// Health check
app.get('/api/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/requests', requestRoutes);

// 404 handler for undefined routes
// Catch all undefined routes and forward to error handler
app.use((req, _res, next) => {
  const err = new Error('Route not found');
  (err as any).status = 404;
  next(err);
});

// Global error handler (must be last)
app.use(errorHandler);

const start = async () => {
  try {
    await connectDb();

    const server = app.listen(config.port, () => {
      console.log(`🚀 API server running on http://localhost:${config.port}`);
      console.log(`Health check: http://localhost:${config.port}/api/health`);
    });

    // Graceful shutdown (important for production / Docker / PM2)
    const gracefulShutdown = () => {
      console.log('Shutting down gracefully...');
      server.close(() => {
        console.log('Server closed.');
        process.exit(0);
      });
    };

    process.on('SIGTERM', gracefulShutdown);
    process.on('SIGINT', gracefulShutdown);

  } catch (err) {
    console.error('❌ Failed to start server:', err);
    process.exit(1);
  }
};

start();