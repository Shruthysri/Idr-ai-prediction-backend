import { Router, Request, Response } from 'express';
import { DisputeRequest, AiDecision } from '../models/types';
import { aiPredictionService } from '../services/ai-prediction.service';

const router = Router();

/**
 * POST /api/predict
 * Main endpoint for IDR dispute prediction
 */
router.post('/predict', async (req: Request, res: Response) => {
  try {
    const request: DisputeRequest = req.body;

    // Validate request
    const validation = validateDisputeRequest(request);
    if (!validation.valid) {
      return res.status(400).json({ error: validation.error });
    }

    // Get AI prediction
    const decision: AiDecision = await aiPredictionService.predictDispute(request);

    res.json(decision);
  } catch (error: any) {
    console.error('Prediction Error:', error);
    res.status(500).json({
      error: 'Failed to generate prediction',
      message: error.message
    });
  }
});

/**
 * GET /api/health
 * Health check endpoint
 */
router.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'Backend is running', timestamp: new Date().toISOString() });
});

/**
 * Validate DisputeRequest
 */
function validateDisputeRequest(
  request: any
): { valid: boolean; error?: string } {
  const required = [
    'providerName',
    'payerName',
    'serviceCode',
    'dateOfService',
    'location',
    'claimType',
    'providerCharge',
    'payerOffer'
  ];

  for (const field of required) {
    if (!request[field]) {
      return { valid: false, error: `Missing required field: ${field}` };
    }
  }

  if (typeof request.providerCharge !== 'number' || request.providerCharge <= 0) {
    return { valid: false, error: 'providerCharge must be a positive number' };
  }

  if (typeof request.payerOffer !== 'number' || request.payerOffer < 0) {
    return { valid: false, error: 'payerOffer must be a non-negative number' };
  }

  if (!['In-Network', 'Out-of-Network'].includes(request.claimType)) {
    return {
      valid: false,
      error: 'claimType must be "In-Network" or "Out-of-Network"'
    };
  }

  return { valid: true };
}

export default router;
