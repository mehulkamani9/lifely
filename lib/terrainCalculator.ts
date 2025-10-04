import type {
  HMSFactors,
  HMSTerrain,
  AxisScore,
  AxisStatus,
  TrendDirection,
} from './mock';

/**
 * Calculate Healing Momentum Score (HMS) from factors
 *
 * Scoring breakdown:
 * - Adherence: 40% (adherencePct * 0.4)
 * - FAS: 30% (fas * 0.3)
 * - Lifestyle: 15% (lifestyleScore * 0.15)
 * - Symptoms: 10% (symptomsDelta mapped to 0-100 * 0.1)
 * - Labs: 5% (labsSignal mapped to 0-100 * 0.05, if present)
 */
export function calculateHMS(
  factors: HMSFactors,
  previousScore?: number
): HMSTerrain {
  const {
    adherencePct,
    fas,
    symptomsDelta,
    lifestyleScore,
    labsSignal,
  } = factors;

  // Map symptomsDelta (-10..+10) to 0..100
  const symptomsScore = ((symptomsDelta + 10) / 20) * 100;

  // Calculate base score
  let score =
    adherencePct * 0.4 +
    fas * 0.3 +
    lifestyleScore * 0.15 +
    symptomsScore * 0.1;

  // Add labs if present (5%)
  if (labsSignal !== undefined) {
    const labsScore = ((labsSignal + 10) / 20) * 100;
    score += labsScore * 0.05;
  }

  // Clamp to 0-100
  score = Math.round(Math.max(0, Math.min(score, 100)));

  // Determine trend
  let trend: TrendDirection = 'flat';
  if (previousScore !== undefined) {
    if (score > previousScore + 5) trend = 'up';
    else if (score < previousScore - 5) trend = 'down';
  }

  // Generate focus line
  const focusLine = generateHMSFocusLine(score, factors);

  return {
    score,
    trend,
    focusLine,
    factors,
    lastUpdatedISO: new Date().toISOString(),
  };
}

function generateHMSFocusLine(score: number, factors: HMSFactors): string {
  if (score >= 80) {
    return 'Excellent momentum — steady routines are working!';
  }

  if (score >= 70) {
    return 'Steady energy & calm digestion';
  }

  if (factors.adherencePct < 70) {
    return 'Small steps in adherence build momentum.';
  }

  if (factors.fas < 65) {
    return 'Earlier, lighter dinners support steadier energy.';
  }

  if (factors.lifestyleScore < 65) {
    return 'Sleep and hydration are key this week.';
  }

  return 'Focus on steady routines — momentum is building.';
}

/**
 * Calculate Axis Scores from HMS and contributors
 *
 * Each axis starts from HMS ± small random noise (±3)
 * Then adjusted by contributors (-10..+10 each)
 *
 * Status derived from:
 * - score ≥70 or net contributors ≥ +3 → improving
 * - 55-69 and |net| < 3 → stable
 * - <55 or net ≤ -3 → attention
 */
export function calculateAxes(
  hmsScore: number,
  baseAxes: AxisScore[],
  previousAxes?: AxisScore[]
): AxisScore[] {
  return baseAxes.map((axis) => {
    // Start from HMS with small noise
    const noise = Math.floor(Math.random() * 7) - 3; // -3 to +3
    let score = hmsScore + noise;

    // Apply contributors (scale from -10..+10 to actual point adjustments)
    const { adherence, food, lifestyle, symptoms, labs } = axis.contributors;
    const contributorsNet = adherence + food + lifestyle + symptoms + (labs || 0);

    // Apply contributor adjustments (scaled down for realism)
    score += contributorsNet * 0.5; // Each point of contributor = 0.5 axis points

    // Clamp to 0-100
    score = Math.round(Math.max(0, Math.min(score, 100)));

    // Determine status
    let status: AxisStatus = 'stable';
    if (score >= 70 || contributorsNet >= 3) {
      status = 'improving';
    } else if (score < 55 || contributorsNet <= -3) {
      status = 'attention';
    }

    // Determine trend
    let trend: TrendDirection = 'flat';
    if (previousAxes) {
      const prevAxis = previousAxes.find((a) => a.key === axis.key);
      if (prevAxis) {
        if (score > prevAxis.score + 5) trend = 'up';
        else if (score < prevAxis.score - 5) trend = 'down';
      }
    } else {
      // Use contributors net to infer trend
      if (contributorsNet >= 3) trend = 'up';
      else if (contributorsNet <= -3) trend = 'down';
    }

    return {
      ...axis,
      score,
      status,
      trend,
    };
  });
}

/**
 * Generate weekly insights from axis scores
 */
export function generateWeeklyInsights(axes: AxisScore[]): string[] {
  const insights: string[] = [];

  // Find improving axes
  const improving = axes.filter((a) => a.status === 'improving');
  if (improving.length > 0) {
    const axis = improving[0];
    insights.push(
      `${axis.label} trending up${axis.contributors.food > 0 ? ' with steadier meals' : ''}.`
    );
  }

  // Find axes needing attention
  const attention = axes.filter((a) => a.status === 'attention');
  if (attention.length > 0) {
    const axis = attention[0];
    const reason =
      axis.contributors.food < -2
        ? 'meal timing'
        : axis.contributors.lifestyle < -2
          ? 'sleep or hydration'
          : 'recent patterns';
    insights.push(`${axis.label} needs support — check ${reason}.`);
  }

  // Food-related insight
  const foodImpacted = axes.find((a) => Math.abs(a.contributors.food) >= 3);
  if (foodImpacted && insights.length < 3) {
    if (foodImpacted.contributors.food > 0) {
      insights.push(`Great food choices supporting ${foodImpacted.label}.`);
    } else {
      insights.push(`Late or heavy meals slowed ${foodImpacted.label} balance.`);
    }
  }

  return insights.slice(0, 3);
}
