export type RiskInput = {
  legal: number;
  housing: number;
  health: number;
  educationWork: number;
  social: number;
};

export function classify(level: number) {
  if (level >= 75) return 'CRITICAL';
  if (level >= 50) return 'HIGH';
  if (level >= 30) return 'MEDIUM';
  return 'LOW';
}

export function buildRisk(input: RiskInput) {
  const overall = Number((input.legal * 0.2 + input.housing * 0.25 + input.health * 0.25 + input.educationWork * 0.15 + input.social * 0.15).toFixed(2));
  const riskFactors: string[] = [];
  const protectiveFactors: string[] = [];

  Object.entries(input).forEach(([k, v]) => {
    if (v >= 60) riskFactors.push(`${k}: vulnerabilidad elevada`);
    if (v <= 30) protectiveFactors.push(`${k}: factor protector activo`);
  });

  return {
    overallScore: overall,
    overallLevel: classify(overall),
    legalRisk: input.legal,
    housingRisk: input.housing,
    healthRisk: input.health,
    educationWorkRisk: input.educationWork,
    socialRisk: input.social,
    riskFactors,
    protectiveFactors,
    explanation:
      'Orientación técnica de apoyo a la intervención profesional. No es diagnóstico clínico ni decisión automatizada final.',
  };
}
