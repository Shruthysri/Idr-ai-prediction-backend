# IDR AI Backend

## Project Overview

**IDR AI Backend** is an intelligent dispute resolution prediction service that powers the IDR AI Dashboard. It provides AI-powered analytics and predictions for independent dispute resolution cases using OpenAI's advanced language models combined with historical case data analysis.

### Core Functionality
- **AI Prediction Engine**: Uses OpenAI GPT models to analyze and predict dispute resolution outcomes
- **Case Data Processing**: Processes complex healthcare dispute cases with multiple attributes
- **Historical Analysis**: Analyzes patterns from historical case data to improve predictions
- **RESTful API**: Provides clean, well-documented endpoints for frontend consumption
- **CORS Support**: Configured for secure cross-origin communication with frontend

### Key Features
- Intelligent case outcome prediction
- Comprehensive case analysis and insights
- Health monitoring and status endpoints
- Error handling and logging
- Mock AI fallback for development without API keys

## Tech Stack
- **Runtime**: Node.js
- **Framework**: Express
- **Language**: TypeScript
- **AI Provider**: OpenAI API
- **Development**: TSX (TypeScript watcher)
- **Additional**: CORS, dotenv

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and add your OpenAI API key:

```bash
cp .env.example .env
```

Edit `.env`:
```
OPENAI_API_KEY=sk-...your-key...
PORT=3000
NODE_ENV=development
```

**Get OpenAI API Key:**
- Go to https://platform.openai.com/api/keys
- Create a new secret key
- Add credit/payment method to your account

### 3. Run Development Server

```bash
npm run dev
```

Server will start at `http://localhost:3000`

## API Endpoints

### Health Check
```bash
GET http://localhost:3000/api/health
```

### Predict Outcome
```bash
POST http://localhost:3000/api/predict
Content-Type: application/json

{
  "providerName": "Dr. Smith",
  "payerName": "BlueCross",
  "serviceCode": "99213",
  "dateOfService": "2024-01-15",
  "location": "New York",
  "claimType": "Out-of-Network",
  "providerCharge": 500,
  "payerOffer": 300,
  "providerSpecialty": "Primary Care",
  "patientAge": 45
}
```

**Response:**
```json
{
  "providerProbability": 0.72,
  "payerProbability": 0.28,
  "predictedWinner": "Provider",
  "confidence": "High",
  "explanation": "Based on 3 similar cases...",
  "reasoning": {
    "gapAnalysis": "...",
    "historicalTrend": "...",
    "marketFactor": "...",
    "aiInsight": "..."
  },
  "similarCases": [
    {
      "caseId": "CASE-2024-001",
      "outcome": "Provider",
      "similarity": 95,
      "settlementAmount": 425
    }
  ],
  "nextStep": "Prepare market rate documentation...",
  "historicalReferenceRange": "65%-85%"
}
```

## Project Structure

```
src/
├── server.ts              # Express app setup
├── routes/
│   └── predict.route.ts   # API endpoints
├── services/
│   └── ai-prediction.service.ts  # AI logic
├── models/
│   └── types.ts           # TypeScript interfaces
└── data/
    └── sample-cases.ts    # Historical case data
```

## How It Works

1. **Request** - Client sends dispute details
2. **Find Similar Cases** - Query historical cases database
3. **Build Context** - Prepare AI prompt with similar cases
4. **OpenAI Analysis** - GPT-4o analyzes and predicts outcome
5. **Parse & Format** - Convert AI response to structured prediction
6. **Response** - Return probability, winner, and reasoning

## Technologies

- **Node.js** - Runtime
- **Express** - Web framework
- **TypeScript** - Type safety
- **OpenAI API** - AI predictions
- **CORS** - Cross-origin support

## Commands

```bash
npm run dev          # Start dev server with auto-reload
npm run build        # Compile TypeScript
npm start            # Run compiled app
npm run type-check   # Check types without building
```

## Next Steps

1. ✅ Backend API created
2. → Connect frontend to backend
3. → Add database (PostgreSQL/MongoDB)
4. → Build case management interface
5. → Add more historical cases
