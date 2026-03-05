import { HistoricalCase } from '../models/types';

// Sample historical cases - in production, this would come from a database
export const historicalCases: HistoricalCase[] = [
  {
    id: 'CASE-2024-001',
    date: '2024-01-15',
    request: {
      providerName: 'Dr. Sarah Mitchell',
      payerName: 'BlueCross BlueShield',
      serviceCode: '99213',
      dateOfService: '2023-12-10',
      location: 'New York',
      claimType: 'Out-of-Network',
      providerCharge: 500,
      payerOffer: 250,
      providerSpecialty: 'Primary Care',
      patientAge: 45
    },
    outcome: {
      winner: 'Provider',
      settlementAmount: 425,
      providerCharge: 500,
      payerOffer: 250,
      finalAmount: 425
    },
    reasoning: 'Out-of-Network primary care claim with significant gap. Market rates support provider position.'
  },
  {
    id: 'CASE-2024-002',
    date: '2024-01-20',
    request: {
      providerName: 'Cardiac Specialists Inc',
      payerName: 'United Healthcare',
      serviceCode: '99285',
      dateOfService: '2023-12-15',
      location: 'Texas',
      claimType: 'Out-of-Network',
      providerCharge: 1200,
      payerOffer: 400,
      providerSpecialty: 'Specialist',
      patientAge: 62
    },
    outcome: {
      winner: 'Payer',
      settlementAmount: 520,
      providerCharge: 1200,
      payerOffer: 400,
      finalAmount: 520
    },
    reasoning: 'Large gap but specialist market analysis showed provider overcharging. Payer position stronger.'
  },
  {
    id: 'CASE-2024-003',
    date: '2024-02-05',
    request: {
      providerName: 'City Hospital ER',
      payerName: 'Aetna',
      serviceCode: '99285',
      dateOfService: '2024-01-10',
      location: 'California',
      claimType: 'In-Network',
      providerCharge: 800,
      payerOffer: 650,
      providerSpecialty: 'Emergency',
      patientAge: 35
    },
    outcome: {
      winner: 'Payer',
      settlementAmount: 675,
      providerCharge: 800,
      payerOffer: 650,
      finalAmount: 675
    },
    reasoning: 'In-Network claim with smaller gap. Payer typically prevails in network disputes.'
  },
  {
    id: 'CASE-2024-004',
    date: '2024-02-10',
    request: {
      providerName: 'Orthopedic Surgery Associates',
      payerName: 'Cigna',
      serviceCode: '99244',
      dateOfService: '2024-01-05',
      location: 'Florida',
      claimType: 'Out-of-Network',
      providerCharge: 950,
      payerOffer: 500,
      providerSpecialty: 'Surgery',
      patientAge: 58
    },
    outcome: {
      winner: 'Provider',
      settlementAmount: 850,
      providerCharge: 950,
      payerOffer: 500,
      finalAmount: 850
    },
    reasoning: 'Surgery specialty out-of-network. Provider market documentation supported higher settlement.'
  },
  {
    id: 'CASE-2024-005',
    date: '2024-02-15',
    request: {
      providerName: 'General Clinic',
      payerName: 'Humana',
      serviceCode: '99213',
      dateOfService: '2024-01-20',
      location: 'Ohio',
      claimType: 'In-Network',
      providerCharge: 250,
      payerOffer: 180,
      providerSpecialty: 'Primary Care',
      patientAge: 42
    },
    outcome: {
      winner: 'Payer',
      settlementAmount: 200,
      providerCharge: 250,
      payerOffer: 180,
      finalAmount: 200
    },
    reasoning: 'In-Network contract rates favor payer. Dispute resolution standard for network claims.'
  },
  {
    id: 'CASE-2024-006',
    date: '2024-03-01',
    request: {
      providerName: 'Women\'s Health Center',
      payerName: 'Kaiser',
      serviceCode: '99395',
      dateOfService: '2024-02-05',
      location: 'Washington',
      claimType: 'Out-of-Network',
      providerCharge: 600,
      payerOffer: 350,
      providerSpecialty: 'Specialist',
      patientAge: 55
    },
    outcome: {
      winner: 'Provider',
      settlementAmount: 520,
      providerCharge: 600,
      payerOffer: 350,
      finalAmount: 520
    },
    reasoning: 'Specialist OON care justified higher rates based on RUC database comparisons.'
  },
  {
    id: 'CASE-2024-007',
    date: '2024-03-10',
    request: {
      providerName: 'Emergency Department',
      payerName: 'Oxford',
      serviceCode: '99291',
      dateOfService: '2024-02-20',
      location: 'New Jersey',
      claimType: 'Out-of-Network',
      providerCharge: 2000,
      payerOffer: 1000,
      providerSpecialty: 'Emergency',
      patientAge: 70
    },
    outcome: {
      winner: 'Provider',
      settlementAmount: 1800,
      providerCharge: 2000,
      payerOffer: 1000,
      finalAmount: 1800
    },
    reasoning: 'Emergency OON cases heavily favor provider. Critical care complexity supported higher settlement.'
  },
  {
    id: 'CASE-2024-008',
    date: '2024-03-15',
    request: {
      providerName: 'Mental Health Services',
      payerName: 'United',
      serviceCode: '90834',
      dateOfService: '2024-02-28',
      location: 'Illinois',
      claimType: 'In-Network',
      providerCharge: 200,
      payerOffer: 120,
      providerSpecialty: 'Other',
      patientAge: 40
    },
    outcome: {
      winner: 'Payer',
      settlementAmount: 140,
      providerCharge: 200,
      payerOffer: 120,
      finalAmount: 140
    },
    reasoning: 'In-Network behavioral health with standard negotiated rates.'
  },
  {
    id: 'CASE-2024-009',
    date: '2024-03-20',
    request: {
      providerName: 'Interventional Radiology',
      payerName: 'Anthem',
      serviceCode: '36010',
      dateOfService: '2024-03-01',
      location: 'Georgia',
      claimType: 'Out-of-Network',
      providerCharge: 3500,
      payerOffer: 1500,
      providerSpecialty: 'Specialist',
      patientAge: 65
    },
    outcome: {
      winner: 'Provider',
      settlementAmount: 2950,
      providerCharge: 3500,
      payerOffer: 1500,
      finalAmount: 2950
    },
    reasoning: 'Complex interventional procedure OON. Provider specialty and rarity supported pricing.'
  },
  {
    id: 'CASE-2024-010',
    date: '2024-03-25',
    request: {
      providerName: 'Neighborhood Urgent Care',
      payerName: 'Aetna',
      serviceCode: '99282',
      dateOfService: '2024-03-10',
      location: 'Arizona',
      claimType: 'In-Network',
      providerCharge: 300,
      payerOffer: 200,
      providerSpecialty: 'Emergency',
      patientAge: 28
    },
    outcome: {
      winner: 'Payer',
      settlementAmount: 225,
      providerCharge: 300,
      payerOffer: 200,
      finalAmount: 225
    },
    reasoning: 'In-Network urgent care with established fee schedule.'
  }
];

// Helper function to find similar cases
export function findSimilarCases(
  request: any,
  limit: number = 3
): Array<HistoricalCase & { similarityScore: number }> {
  const withScores = historicalCases.map((caseData) => ({
    ...caseData,
    similarityScore: calculateSimilarity(request, caseData.request)
  }));

  return withScores
    .sort((a, b) => b.similarityScore - a.similarityScore)
    .slice(0, limit);
}

// Calculate similarity between two requests (0-100%)
function calculateSimilarity(req1: any, req2: any): number {
  let score = 0;
  const maxScore = 100;

  // Same service code: 25 points
  if (req1.serviceCode === req2.serviceCode) score += 25;

  // Same claim type: 15 points
  if (req1.claimType === req2.claimType) score += 15;

  // Same specialty: 20 points
  if (req1.providerSpecialty === req2.providerSpecialty) score += 20;

  // Similar location (state): 10 points
  if (req1.location && req2.location && req1.location.includes(req2.location.split(',')[0])) {
    score += 10;
  }

  // Gap ratio similarity: 20 points (if within 10%)
  const gap1 = Math.max(req1.providerCharge - req1.payerOffer, 0) / Math.max(req1.providerCharge, 1);
  const gap2 = Math.max(req2.providerCharge - req2.payerOffer, 0) / Math.max(req2.providerCharge, 1);
  if (Math.abs(gap1 - gap2) < 0.1) score += 20;

  return Math.min(score, maxScore);
}
