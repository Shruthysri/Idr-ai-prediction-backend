import express, { Express } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import predictRoutes from './routes/predict.route';

// Load environment variables
dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;

// CORS configuration - allow frontend
const corsOptions = {
  origin: [
    'http://localhost:4200',
    'http://localhost:3000',
    'http://127.0.0.1:4200',
    'http://127.0.0.1:3000',
    '*'
  ],
  credentials: true,
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/api', predictRoutes);

// Welcome endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'IDR AI Prediction Backend',
    version: '1.0.0',
    endpoints: {
      health: 'GET /api/health',
      predict: 'POST /api/predict'
    }
  });
});

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error', message: err.message });
});

// Start server
app.listen(port, () => {
  console.log(`🚀 IDR AI Backend running at http://localhost:${port}`);
  console.log(`📊 Prediction API: POST http://localhost:${port}/api/predict`);
  console.log(`❤️  Health Check: GET http://localhost:${port}/api/health`);
  console.log(`🤖 Mode: Using ${process.env.USE_MOCK === 'true' ? 'MOCK AI' : !process.env.OPENAI_API_KEY ? 'MOCK AI (no API key)' : 'REAL OpenAI'}`);
});
