# IDR AI Backend

AI-powered independent dispute resolution prediction service using OpenAI and historical case analysis.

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
