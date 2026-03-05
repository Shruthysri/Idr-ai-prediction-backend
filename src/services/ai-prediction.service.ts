import OpenAI from 'openai';
import { DisputeRequest, AiDecision, HistoricalCase } from '../models/types';
import { findSimilarCases, historicalCases } from '../data/sample-cases';

// Use mock mode if no API key or set USE_MOCK=true
const USE_MOCK = process.env.USE_MOCK === 'true' || !process.env.OPENAI_API_KEY;

let openai: OpenAI | null = null;
if (!USE_MOCK && process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

export class AiPredictionService {
  /**
   * Predict IDR outcome using AI or mock data
   */
  async predictDispute(request: DisputeRequest): Promise<AiDecision> {
    try {
      // Find similar historical cases for context
      const similarCases = findSimilarCases(request);

      if (USE_MOCK || !openai) {
        console.log('📋 Using MOCK AI mode (no OpenAI calls)');
        return this.mockPrediction(request, similarCases);
      }

      // Use real OpenAI
      const caseContext = this.buildCaseContext(request, similarCases);
      const aiAnalysis = await this.callOpenAiForPrediction(caseContext);
      const decision = this.parseAiResponse(aiAnalysis, similarCases);
      return decision;
    } catch (error) {
      console.error('AI Prediction Error:', error);
      // Fallback to mock if OpenAI fails
      console.log('⚠️  OpenAI failed, falling back to mock prediction');
      const similarCases = findSimilarCases(request);
      return this.mockPrediction(request, similarCases);
    }
  }

  /**
   * Mock prediction (no API calls) - perfect for testing
   */
  private mockPrediction(
    request: DisputeRequest,
    similarCases: Array<HistoricalCase & { similarityScore: number }>
  ): AiDecision {
    // Calculate based on similar cases and gap
    const gap = Math.max(request.providerCharge - request.payerOffer, 0);
    const gapRatio = gap / Math.max(request.providerCharge, 1);

    let providerProb = 0.5 + 0.35 * gapRatio;

    // Specialty adjustments
    if (request.providerSpecialty === 'Emergency' || request.providerSpecialty === 'Surgery') {
      providerProb += 0.15;
    } else if (request.providerSpecialty === 'Primary Care') {
      providerProb -= 0.08;
    }

    // Network effect
    if (request.claimType === 'Out-of-Network') {
      providerProb += 0.1;
    } else {
      providerProb -= 0.05;
    }

    // Similar cases trend
    const providerWinsInSimilar = similarCases.filter(c => c.outcome.winner === 'Provider').length;
    providerProb += (providerWinsInSimilar / similarCases.length) * 0.15;

    providerProb = Math.min(0.95, Math.max(0.05, providerProb));
    const payerProb = 1 - providerProb;

    const predictedWinner = providerProb >= payerProb ? 'Provider' : 'Payer';

    const delta = Math.abs(providerProb - payerProb);
    const confidence: AiDecision['confidence'] =
      delta >= 0.25 ? 'High' : delta >= 0.12 ? 'Medium' : 'Low';

    return {
      providerProbability: Math.round(providerProb * 1000) / 1000,
      payerProbability: Math.round(payerProb * 1000) / 1000,
      predictedWinner,
      confidence,
      explanation: `Based on analysis of ${similarCases.length} similar cases and market data: ${predictedWinner === 'Provider' ? 'Provider has a strong position due to out-of-network status and specialty type.' : 'Payer is likely to prevail based on contracted fee schedules and historical patterns.'}`,
      reasoning: {
        gapAnalysis: `Gap of $${gap} (${Math.round(gapRatio * 100)}% of provider charge) - ${gapRatio > 0.3 ? 'significant' : gapRatio > 0.15 ? 'moderate' : 'small'} dispute gap`,
        historicalTrend: `${similarCases.length} similar cases analyzed: ${providerWinsInSimilar} provider wins, ${similarCases.length - providerWinsInSimilar} payer wins`,
        marketFactor: `${request.providerSpecialty || 'Unknown'} specialty in ${request.claimType.toLowerCase()} setting`,
        aiInsight: `Confidence: ${confidence} | Based on mock analysis of historical patterns and market rates`
      },
      similarCases: similarCases.map((caseData) => ({
        caseId: caseData.id,
        outcome: caseData.outcome.winner,
        similarity: caseData.similarityScore,
        settlementAmount: caseData.outcome.finalAmount
      })),
      nextStep: predictedWinner === 'Provider'
        ? 'Prepare market rate documentation and specialty-specific RUC database comparisons. Document clinical necessity.'
        : 'Consolidate payer position with contract fee schedules and reference-based pricing benchmarks.',
      historicalReferenceRange: predictedWinner === 'Provider' ? '65%–85%' : '50%–70%'
    };
  }

  /**
   * Build context from similar historical cases for AI analysis
   */
  private buildCaseContext(
    request: DisputeRequest,
    similarCases: Array<HistoricalCase & { similarityScore: number }>
  ): string {
    const caseDetails = `
Current IDR Dispute:
- Provider: ${request.providerName}
- Payer: ${request.payerName}
- Service Code: ${request.serviceCode}
- Date of Service: ${request.dateOfService}
- Location: ${request.location}
- Claim Type: ${request.claimType}
- Provider Charge: $${request.providerCharge}
- Payer Offer: $${request.payerOffer}
- Gap: $${request.providerCharge - request.payerOffer} (${Math.round(((request.providerCharge - request.payerOffer) / request.providerCharge) * 100)}%)
- Provider Specialty: ${request.providerSpecialty || 'Unknown'}
- Patient Age: ${request.patientAge || 'Unknown'}
`;

    const similarCasesContext = similarCases
      .map(
        (caseData, idx) => `
Similar Case #${idx + 1} (${Math.round(caseData.similarityScore)}% match):
- Service Code: ${caseData.request.serviceCode}
- Claim Type: ${caseData.request.claimType}
- Provider Charge: $${caseData.request.providerCharge}
- Payer Offer: $${caseData.request.payerOffer}
- OUTCOME: ${caseData.outcome.winner} won with settlement at $${caseData.outcome.finalAmount}
- Reasoning: ${caseData.reasoning}
`
      )
      .join('\n');

    return `${caseDetails}\n\nHistorical Similar Cases for Reference:\n${similarCasesContext}`;
  }

  /**
   * Call OpenAI API for prediction analysis
   */
  private async callOpenAiForPrediction(caseContext: string): Promise<string> {
    if (!openai) throw new Error('OpenAI not configured');

    const systemPrompt = `You are an expert healthcare dispute resolution analyst with deep knowledge of:
- IDR (Independent Dispute Resolution) outcomes
- CPT code valuations
- Geographic and specialty-based pricing
- Payer vs Provider negotiation patterns
- Historical settlement trends

Analyze the provided IDR case and similar historical cases to predict the outcome.

Provide a structured analysis including:
1. Provider Win Probability (0-100%)
2. Predicted Winner (Provider or Payer)
3. Confidence Level (Low/Medium/High)
4. Key Reasoning (gap analysis, specialty factors, market trends)
5. Settlement Amount Prediction
6. Next Steps Recommendation`;

    const userPrompt = `
${caseContext}

Based on these similar historical cases and the current dispute details:

1. What is the probability that the PROVIDER will win? (0-100%)
2. What is the probability that the PAYER will win? (0-100%)
3. Who is likely to WIN this dispute?
4. What is your CONFIDENCE LEVEL? (Low/Medium/High)
5. What are the key factors influencing this prediction?
6. What is the likely SETTLEMENT AMOUNT?
7. What should be the NEXT STEP for each side?

Format your response as clear sections with headers.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.7,
      max_tokens: 1500,
    });

    return response.choices[0].message.content || '';
  }

  /**
   * Parse OpenAI response and convert to AiDecision format
   */
  private parseAiResponse(
    aiResponse: string,
    similarCases: Array<HistoricalCase & { similarityScore: number }>
  ): AiDecision {
    // Extract probabilities using regex
    const providerProbMatch = aiResponse.match(
      /provider.*?(?:probability|probability.*?)(\d+)%/i
    );
    const payerProbMatch = aiResponse.match(/payer.*?(?:probability|probability.*?)(\d+)%/i);

    const providerProb = providerProbMatch
      ? Math.min(parseFloat(providerProbMatch[1]), 100) / 100
      : 0.5;
    const payerProb = payerProbMatch ? Math.min(parseFloat(payerProbMatch[1]), 100) / 100 : 0.5;

    // Determine winner
    const predictedWinner = providerProb >= payerProb ? 'Provider' : 'Payer';

    // Determine confidence
    const delta = Math.abs(providerProb - payerProb);
    const confidence: AiDecision['confidence'] =
      delta >= 0.25 ? 'High' : delta >= 0.12 ? 'Medium' : 'Low';

    // Extract settlement amount
    const settlementMatch = aiResponse.match(/settlement.*?\$(\d+,?\d*)/i);
    const estimatedSettlement = settlementMatch
      ? parseInt(settlementMatch[1].replace(',', ''))
      : 0;

    // Extract key insights from AI response
    const explanationMatch = aiResponse.match(/(?:key factors|reasoning|factors.*?):(.*?)(?=\n\n|\d\.|$)/is);
    const explanation = explanationMatch
      ? explanationMatch[1].trim().substring(0, 200)
      : aiResponse.substring(0, 200);

    return {
      providerProbability: Math.round(providerProb * 1000) / 1000,
      payerProbability: Math.round(payerProb * 1000) / 1000,
      predictedWinner,
      confidence,
      explanation: `Based on ${similarCases.length} similar cases and market analysis: ${explanation}`,
      reasoning: {
        gapAnalysis: 'Gap analysis from historical trend in similar cases',
        historicalTrend: `${similarCases.length} similar cases analyzed`,
        marketFactor: `${predictedWinner} position supported by market data`,
        aiInsight: aiResponse.substring(0, 150)
      },
      similarCases: similarCases.map((caseData) => ({
        caseId: caseData.id,
        outcome: caseData.outcome.winner,
        similarity: caseData.similarityScore,
        settlementAmount: caseData.outcome.finalAmount
      })),
      nextStep: predictedWinner === 'Provider'
        ? 'Prepare market rate documentation and RUC database comparisons'
        : 'Consolidate payer position with fee schedule benchmarks',
      historicalReferenceRange:
        predictedWinner === 'Provider' ? '65%–85%' : '50%–70%'
    };
  }
}

export const aiPredictionService = new AiPredictionService();
