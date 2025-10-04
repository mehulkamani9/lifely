import type {
  MealLog,
  HydrationDay,
  FAS,
  Mode,
  TrendDirection,
} from './mock';

/**
 * Calculate Food Adherence Score (FAS) based on meal logs and hydration
 *
 * Scoring breakdown:
 * - Consistency (40%): % meals logged last 7 days vs 3/day target
 * - Plate Quality (30%): Light/Balanced positive; Heavy −5, Off-Plan −8 each
 * - Timing & Tags (20%): Late dinners and fried/sweets reduce score
 * - Hydration (10%): average / goal
 *
 * Mode adjustments:
 * - Farali: reduce outside penalty by 50%
 * - Festival: relax penalties by 30%
 * - Travel: reduce missing-log penalty by 40%, emphasize hydration
 */
export function calculateFAS(
  mealLogs: MealLog[],
  hydration: Record<string, HydrationDay>,
  mode: Mode,
  previousScore?: number
): FAS {
  const now = Date.now();
  const sevenDaysAgo = now - 7 * 86400000;

  // Filter logs for last 7 days
  const last7Days = mealLogs.filter(
    (log) => new Date(log.dateISO).getTime() >= sevenDaysAgo
  );

  // 1. Consistency Score (40 points)
  const targetMealsPerDay = 3;
  const targetMeals7Days = targetMealsPerDay * 7;
  const loggedMeals = last7Days.length;
  let consistencyPct = loggedMeals / targetMeals7Days;

  // Travel mode: reduce missing-log penalty by 40%
  if (mode.travel) {
    const missingPenalty = 1 - consistencyPct;
    consistencyPct = 1 - missingPenalty * 0.6;
  }

  const consistencyScore = Math.min(consistencyPct * 40, 40);

  // 2. Plate Quality Score (30 points)
  let plateScore = 30;
  const plateCounts = {
    light: 0,
    balanced: 0,
    heavy: 0,
    offplan: 0,
  };

  last7Days.forEach((log) => {
    plateCounts[log.plate]++;
  });

  // Heavy: −5 each, Off-Plan: −8 each
  plateScore -= plateCounts.heavy * 5;
  plateScore -= plateCounts.offplan * 8;
  plateScore = Math.max(0, Math.min(plateScore, 30));

  // 3. Timing & Tags Score (20 points)
  let timingScore = 20;
  let lateDinnerCount = 0;
  let friedCount = 0;
  let sweetsCount = 0;

  last7Days.forEach((log) => {
    if (log.tags.includes('late')) lateDinnerCount++;
    if (log.tags.includes('fried')) friedCount++;
    if (log.tags.includes('sweets')) sweetsCount++;
  });

  const lateDinnerPct = loggedMeals > 0 ? (lateDinnerCount / loggedMeals) * 100 : 0;

  // Late dinners: up to −10 points
  timingScore -= Math.min((lateDinnerPct / 100) * 10, 10);

  // Fried/sweets: up to −10 points combined
  const unhealthyCount = friedCount + sweetsCount;
  timingScore -= Math.min(unhealthyCount * 2, 10);

  // Festival mode: relax penalties by 30%
  if (mode.festival) {
    const penalty = 20 - timingScore;
    timingScore = 20 - penalty * 0.7;
  }

  timingScore = Math.max(0, timingScore);

  // 4. Hydration Score (10 points)
  const hydrationDays = Object.values(hydration);
  const avgHydration =
    hydrationDays.length > 0
      ? hydrationDays.reduce((sum, day) => sum + day.completed, 0) / hydrationDays.length
      : 0;
  const avgGoal =
    hydrationDays.length > 0
      ? hydrationDays.reduce((sum, day) => sum + day.goal, 0) / hydrationDays.length
      : 8;

  let hydrationScore = avgGoal > 0 ? (avgHydration / avgGoal) * 10 : 0;

  // Travel mode: emphasize hydration (bonus up to 2 points)
  if (mode.travel && avgHydration >= avgGoal * 0.9) {
    hydrationScore = Math.min(hydrationScore + 2, 12);
  }

  hydrationScore = Math.min(hydrationScore, 10);

  // Total Score (clamped 0-100)
  const totalScore = Math.round(
    Math.max(0, Math.min(consistencyScore + plateScore + timingScore + hydrationScore, 100))
  );

  // Determine trend
  let trend: TrendDirection = 'flat';
  if (previousScore !== undefined) {
    if (totalScore > previousScore + 5) trend = 'up';
    else if (totalScore < previousScore - 5) trend = 'down';
  }

  // Generate summaries
  const simpleSummary = generateSimpleSummary(
    totalScore,
    consistencyPct,
    plateCounts,
    lateDinnerCount,
    mode
  );

  const detailedSummary = generateDetailedSummary(
    totalScore,
    consistencyPct,
    plateCounts,
    lateDinnerCount,
    friedCount + sweetsCount,
    avgHydration,
    avgGoal,
    mode
  );

  return {
    score: totalScore,
    trend,
    simpleSummary,
    detailedSummary,
  };
}

function generateSimpleSummary(
  score: number,
  consistencyPct: number,
  plateCounts: Record<string, number>,
  lateDinnerCount: number,
  mode: Mode
): string {
  if (mode.festival) {
    return `Food rhythm ${score}% — festival week, staying balanced.`;
  }

  if (mode.travel) {
    return `Food rhythm ${score}% — traveling, keeping it steady.`;
  }

  if (score >= 80) {
    return `Food rhythm ${score}% — excellent consistency!`;
  }

  if (score >= 70) {
    return `Food rhythm ${score}% — getting steadier.`;
  }

  if (plateCounts.heavy > 2) {
    return `Meals logged often but dinners were heavy.`;
  }

  if (lateDinnerCount > 2) {
    return `Food rhythm ${score}% — try earlier dinners this week.`;
  }

  return `Food rhythm ${score}% — small shifts build momentum.`;
}

function generateDetailedSummary(
  score: number,
  consistencyPct: number,
  plateCounts: Record<string, number>,
  lateDinnerCount: number,
  unhealthyCount: number,
  avgHydration: number,
  avgGoal: number,
  mode: Mode
): string {
  const parts: string[] = [];

  // Logging consistency
  const logPct = Math.round(consistencyPct * 100);
  parts.push(`Logging ${logPct}%`);

  // Plate quality issues
  if (plateCounts.heavy > 0 || plateCounts.offplan > 0) {
    const issues: string[] = [];
    if (plateCounts.heavy > 0) issues.push(`heavy meals ×${plateCounts.heavy}`);
    if (plateCounts.offplan > 0) issues.push(`off-plan ×${plateCounts.offplan}`);
    parts.push(`${issues.join(' and ')} reduced score`);
  }

  // Timing issues
  if (lateDinnerCount > 1) {
    parts.push(`late dinners ×${lateDinnerCount} lowered Hormone and Gut axes`);
  }

  // Hydration
  const hydrationText = `Hydration ~${Math.round(avgHydration)}/${Math.round(avgGoal)}`;
  if (avgHydration >= avgGoal * 0.8) {
    parts.push(`${hydrationText} supports steadier mornings`);
  } else {
    parts.push(`${hydrationText} — aim for ${Math.round(avgGoal)} glasses`);
  }

  // Mode-specific notes
  if (mode.farali) {
    parts.push('Farali compliance tracked');
  }

  if (mode.travel) {
    parts.push('Travel adjustments applied');
  }

  return parts.join('; ') + '.';
}
