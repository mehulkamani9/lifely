// Mock data for Subscriber Home

export type AxisTag = 'Gut' | 'Mito' | 'Immune' | 'Neuro' | 'Detox' | 'Hormonal' | 'Hormone' | 'Autoimmune' | 'Cardio' | 'Renal';
export type TrendDirection = 'up' | 'flat' | 'down';
export type TimeBlockKey = 'morning' | 'afternoon' | 'evening' | 'bedtime';
export type ItemType = 'nutrient' | 'hydration' | 'movement' | 'breathwork' | 'note';
export type ItemStatus = 'pending' | 'taken' | 'skipped' | 'paused';

export interface Subscriber {
  id: string;
  name: string;
  locale: string;
  faraliMode: boolean;
  travelMode: boolean;
}

export interface HMS {
  score: number;
  trend: TrendDirection;
  focusLine: string;
}

export interface ActionRationale {
  simple: string;
  detailed: string;
}

export interface TodayAction {
  id: string;
  title: string;
  instruction: string;
  axisTag: AxisTag;
  rationale: ActionRationale;
  status?: 'pending' | 'took' | 'skipped' | 'paused';
}

export interface Badges {
  messagesUnread: number;
  mealsFAS: number;
  protocol: {
    version: number;
    day: number;
  };
  leftoversCount: number;
}

// Mock subscriber data
export const mockSubscriber: Subscriber = {
  id: 'sub-001',
  name: 'Neha',
  locale: 'en-IN',
  faraliMode: false,
  travelMode: false,
};

// Mock HMS data
export const mockHMS: HMS = {
  score: 74,
  trend: 'flat',
  focusLine: 'Steady energy & calm digestion',
};

// Mock today's actions
export const mockTodayPlan: TodayAction[] = [
  {
    id: 'action-1',
    title: 'Morning Pack A',
    instruction: 'After breakfast',
    axisTag: 'Gut',
    rationale: {
      simple: 'Supports calm digestion after meals.',
      detailed:
        'Fermented B-complex + magnesium aid ATP production, reduce oxidative stress, and support Gut axis.',
    },
    status: 'pending',
  },
  {
    id: 'action-2',
    title: 'Midday Probiotic',
    instruction: 'With lunch or light snack',
    axisTag: 'Immune',
    rationale: {
      simple: 'Strengthens gut flora and immune response.',
      detailed:
        'Multi-strain probiotics enhance mucosal immunity, support microbiome diversity, and improve nutrient absorption.',
    },
    status: 'pending',
  },
];

// Mock badges
export const mockBadges: Badges = {
  messagesUnread: 1,
  mealsFAS: 68,
  protocol: {
    version: 3,
    day: 8,
  },
  leftoversCount: 2,
};

// Old alert system removed - use mockAlerts array instead

// ============ Today's Guidance Types & Data ============

export interface Mode {
  travel: boolean;
  flare: boolean;
  farali: boolean;
  festival: boolean;
}

export interface PlanItem {
  id: string;
  block: TimeBlockKey;
  title: string;
  instruction?: string;
  axis: AxisTag;
  type: ItemType;
  status: ItemStatus;
  rationale: ActionRationale;
  critical?: boolean;
  makeUpHours?: number;
  pausedUntil?: string | null;
  skipReason?: string;
  skipNote?: string;
  pauseNote?: string;
  takenAt?: string;
}

export interface TimeBlock {
  windowLabel: string;
  itemIds: string[];
}

export interface DayPlan {
  dateISO: string;
  todayFocus: string;
  blocks: Record<TimeBlockKey, TimeBlock>;
  items: Record<string, PlanItem>;
  guardrails: {
    changeoverWindow: boolean;
    changeoverDay?: 1 | 3;
    changeoverResponse?: 'good' | 'off' | null;
  };
}

export interface BackfillDay {
  dateISO: string;
  itemIds: string[];
}

export interface Backfill {
  hasBackfill: boolean;
  days: BackfillDay[];
}

// Mock mode state
export const mockMode: Mode = {
  travel: false,
  flare: false,
  farali: false,
  festival: false,
};

// Mock plan items
export const mockPlanItems: Record<string, PlanItem> = {
  'item-1': {
    id: 'item-1',
    block: 'morning',
    title: 'Warm Water',
    instruction: 'First thing upon waking',
    axis: 'Gut',
    type: 'hydration',
    status: 'pending',
    rationale: {
      simple: 'Gently wakes up your digestive system.',
      detailed: 'Warm water stimulates gastric motility, aids in toxin clearance, and prepares the gut for optimal nutrient absorption throughout the day.',
    },
  },
  'item-2': {
    id: 'item-2',
    block: 'morning',
    title: 'Morning Pack A',
    instruction: 'After breakfast',
    axis: 'Gut',
    type: 'nutrient',
    status: 'pending',
    critical: false,
    makeUpHours: 6,
    rationale: {
      simple: 'Supports calm digestion after meals.',
      detailed: 'Fermented B-complex + magnesium aid mitochondrial ATP production, reduce oxidative stress, and support Gut axis.',
    },
  },
  'item-3': {
    id: 'item-3',
    block: 'morning',
    title: '5-Minute Breathing',
    instruction: 'Mid-morning, seated',
    axis: 'Neuro',
    type: 'breathwork',
    status: 'pending',
    rationale: {
      simple: 'Calms the nervous system and reduces stress.',
      detailed: 'Diaphragmatic breathing activates the parasympathetic nervous system, lowers cortisol, and improves vagal tone for better emotional regulation.',
    },
  },
  'item-4': {
    id: 'item-4',
    block: 'afternoon',
    title: 'Midday Probiotic',
    instruction: 'With lunch or light snack',
    axis: 'Immune',
    type: 'nutrient',
    status: 'pending',
    critical: true,
    makeUpHours: 4,
    rationale: {
      simple: 'Strengthens gut flora and immune response.',
      detailed: 'Multi-strain probiotics enhance mucosal immunity, support microbiome diversity, and improve nutrient absorption.',
    },
  },
  'item-5': {
    id: 'item-5',
    block: 'evening',
    title: 'Light Dinner Note',
    instruction: 'Log your evening meal',
    axis: 'Gut',
    type: 'note',
    status: 'pending',
    rationale: {
      simple: 'Track patterns to optimize your healing.',
      detailed: 'Recording meal composition, timing, and post-meal sensations helps identify food sensitivities and optimal eating windows.',
    },
  },
  'item-6': {
    id: 'item-6',
    block: 'evening',
    title: 'Evening Pack B',
    instruction: 'After dinner',
    axis: 'Mito',
    type: 'nutrient',
    status: 'pending',
    makeUpHours: 3,
    rationale: {
      simple: 'Supports cellular energy and recovery overnight.',
      detailed: 'CoQ10 and L-carnitine support mitochondrial function, enhance cellular repair during sleep, and reduce oxidative damage.',
    },
  },
  'item-7': {
    id: 'item-7',
    block: 'bedtime',
    title: 'Magnesium + Sleep Blend',
    instruction: '30 minutes before bed',
    axis: 'Neuro',
    type: 'nutrient',
    status: 'pending',
    critical: true,
    rationale: {
      simple: 'Promotes deep, restorative sleep.',
      detailed: 'Magnesium glycinate with L-theanine supports GABA production, reduces sleep latency, and enhances sleep quality without grogginess.',
    },
  },
};

// Mock day plan
export const mockDayPlan: DayPlan = {
  dateISO: new Date().toISOString().split('T')[0],
  todayFocus: 'Steady routines build healing momentum',
  blocks: {
    morning: {
      windowLabel: '7-10 AM',
      itemIds: ['item-1', 'item-2', 'item-3'],
    },
    afternoon: {
      windowLabel: '12-3 PM',
      itemIds: ['item-4'],
    },
    evening: {
      windowLabel: '6-8 PM',
      itemIds: ['item-5', 'item-6'],
    },
    bedtime: {
      windowLabel: '9-11 PM',
      itemIds: ['item-7'],
    },
  },
  items: mockPlanItems,
  guardrails: {
    changeoverWindow: false, // Set to true for first 72h after protocol change
    changeoverDay: undefined,
    changeoverResponse: null,
  },
};

// Mock backfill data
export const mockBackfill: Backfill = {
  hasBackfill: true,
  days: [
    {
      dateISO: new Date(Date.now() - 86400000).toISOString().split('T')[0], // Yesterday
      itemIds: ['item-2', 'item-4', 'item-7'],
    },
  ],
};

// ============ Meals & Food Engine Types & Data ============

export type PlateScore = 'light' | 'balanced' | 'heavy' | 'offplan';
export type MealTag =
  | 'farali'
  | 'outside'
  | 'fried'
  | 'sweets'
  | 'late'
  | 'festival'
  | 'home'
  | 'highfiber';
export type MealTimeLabel = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface MealLog {
  id: string;
  dateISO: string;
  timeLabel: MealTimeLabel;
  planned: boolean;
  title?: string;
  plate: PlateScore;
  tags: MealTag[];
  photoUrl?: string;
  voiceNoteUrl?: string;
}

export interface HydrationDay {
  dateISO: string;
  goal: number;
  completed: number;
}

export type MacroLevel = 'low' | 'balanced' | 'high';
export type CarbQuality = 'refined' | 'mixed' | 'whole';
export type FatLevel = 'balanced' | 'heavy';

export interface MacroInsights {
  protein: MacroLevel;
  fiber: MacroLevel;
  carbQuality: CarbQuality;
  fats: FatLevel;
  hydrationAvg: number;
}

export interface MicroInsights {
  lateDinnerPct: number;
  diversityCount: number;
  micronutrientHints: string[];
  faraliCompliancePct?: number;
  festivalVariance?: number;
}

export interface FAS {
  score: number;
  trend: TrendDirection;
  simpleSummary: string;
  detailedSummary: string;
}

export interface PlannedMeal {
  timeLabel: MealTimeLabel;
  title: string;
  items: string[];
}

// Mock planned meals for today
export const mockPlannedMeals: PlannedMeal[] = [
  {
    timeLabel: 'lunch',
    title: 'Planned Lunch',
    items: ['Moong dal khichdi', 'Cucumber salad', 'Buttermilk'],
  },
];

// Mock meal logs (last 7 days)
const today = new Date().toISOString().split('T')[0];
const getDaysAgo = (days: number) =>
  new Date(Date.now() - days * 86400000).toISOString().split('T')[0];

export const mockMealLogs: MealLog[] = [
  {
    id: 'meal-1',
    dateISO: getDaysAgo(1),
    timeLabel: 'breakfast',
    planned: true,
    title: 'Oats with almonds',
    plate: 'balanced',
    tags: ['home', 'highfiber'],
  },
  {
    id: 'meal-2',
    dateISO: getDaysAgo(1),
    timeLabel: 'lunch',
    planned: false,
    plate: 'heavy',
    tags: ['outside', 'fried'],
  },
  {
    id: 'meal-3',
    dateISO: getDaysAgo(1),
    timeLabel: 'dinner',
    planned: true,
    title: 'Light dal with roti',
    plate: 'light',
    tags: ['home', 'late'],
  },
  {
    id: 'meal-4',
    dateISO: getDaysAgo(2),
    timeLabel: 'breakfast',
    planned: true,
    title: 'Idli sambar',
    plate: 'balanced',
    tags: ['home'],
  },
  {
    id: 'meal-5',
    dateISO: getDaysAgo(2),
    timeLabel: 'lunch',
    planned: true,
    title: 'Rice with dal',
    plate: 'balanced',
    tags: ['home', 'highfiber'],
  },
  {
    id: 'meal-6',
    dateISO: getDaysAgo(2),
    timeLabel: 'dinner',
    planned: false,
    plate: 'heavy',
    tags: ['outside', 'late'],
  },
  {
    id: 'meal-7',
    dateISO: getDaysAgo(3),
    timeLabel: 'breakfast',
    planned: true,
    title: 'Poha with peanuts',
    plate: 'balanced',
    tags: ['home'],
  },
];

// Mock hydration data
export const mockHydration: Record<string, HydrationDay> = {
  [today]: {
    dateISO: today,
    goal: 8,
    completed: 5,
  },
  [getDaysAgo(1)]: {
    dateISO: getDaysAgo(1),
    goal: 8,
    completed: 7,
  },
  [getDaysAgo(2)]: {
    dateISO: getDaysAgo(2),
    goal: 8,
    completed: 6,
  },
};

// Mock macro insights
export const mockMacroInsights: MacroInsights = {
  protein: 'low',
  fiber: 'balanced',
  carbQuality: 'mixed',
  fats: 'balanced',
  hydrationAvg: 6,
};

// Mock micro insights
export const mockMicroInsights: MicroInsights = {
  lateDinnerPct: 35,
  diversityCount: 9,
  micronutrientHints: ['Calcium gap likely', 'B-vitamins steady'],
  faraliCompliancePct: undefined,
  festivalVariance: undefined,
};

// Mock FAS (will be calculated)
export const mockFAS: FAS = {
  score: 68,
  trend: 'flat',
  simpleSummary: 'Food rhythm 68% - getting steadier.',
  detailedSummary:
    'Logging 78%; late dinners ×2 and heavy meals ×2 reduced score by 12 points. Hydration ~6/8 supports steadier mornings.',
};

// ============ Terrain & HMS Types & Data ============

export interface HMSFactors {
  adherencePct: number; // 0..100
  fas: number; // Food Adherence Score 0..100
  symptomsDelta: number; // -10..+10
  lifestyleScore: number; // 0..100 (sleep, hydration, stress)
  labsSignal?: number; // -10..+10 (optional if labs exist)
}

export interface HMSTerrain {
  score: number; // 0..100
  trend: TrendDirection;
  focusLine: string;
  factors: HMSFactors;
  lastUpdatedISO: string;
}

export type AxisKey =
  | 'Gut'
  | 'Hormone'
  | 'Immune'
  | 'Autoimmune'
  | 'Mito'
  | 'Detox'
  | 'Neuro'
  | 'Cardio'
  | 'Renal';

export type AxisStatus = 'improving' | 'stable' | 'attention';

export interface AxisContributors {
  adherence: number; // -10..+10
  food: number; // -10..+10
  lifestyle: number; // -10..+10
  symptoms: number; // -10..+10
  labs?: number; // -10..+10
}

export interface AxisScore {
  key: AxisKey;
  label: string;
  score: number; // 0..100
  status: AxisStatus;
  trend: TrendDirection;
  contributors: AxisContributors;
  simple: string;
  detailed: string;
  counselorNote?: string;
}

export interface RedFlag {
  level: 'info' | 'warning' | 'critical';
  title?: string;
  message: string;
  action?: string;
}

// Mock HMS Terrain data
export const mockHMSTerrain: HMSTerrain = {
  score: 74,
  trend: 'flat',
  focusLine: 'Steady energy & calm digestion',
  factors: {
    adherencePct: 86,
    fas: 68,
    symptomsDelta: 2,
    lifestyleScore: 70,
    labsSignal: 1,
  },
  lastUpdatedISO: new Date().toISOString(),
};

// Mock Axis Scores
export const mockAxes: AxisScore[] = [
  {
    key: 'Gut',
    label: 'Gut',
    score: 72,
    status: 'improving',
    trend: 'up',
    contributors: {
      adherence: 6,
      food: 3,
      lifestyle: 1,
      symptoms: 2,
      labs: 0,
    },
    simple: 'Helps absorb nutrients and keep energy steady.',
    detailed:
      'Reflects microbiome balance, fiber/hydration rhythm, and meal regularity. Consistent adherence and earlier dinners support this axis.',
    counselorNote: 'Great progress with steadier meal timing!',
  },
  {
    key: 'Hormone',
    label: 'Hormone',
    score: 61,
    status: 'stable',
    trend: 'flat',
    contributors: {
      adherence: 3,
      food: -4,
      lifestyle: -1,
      symptoms: 0,
      labs: -1,
    },
    simple: 'Supports mood stability, sleep-wake rhythm, and appetite.',
    detailed:
      'Influenced by stress, sleep quality, meal timing, and key nutrients (B-vitamins, magnesium). Earlier dinners and consistent sleep windows help balance.',
    counselorNote: 'Try two earlier dinners this week to support circadian rhythm.',
  },
  {
    key: 'Mito',
    label: 'Mitochondria',
    score: 66,
    status: 'improving',
    trend: 'up',
    contributors: {
      adherence: 5,
      food: 2,
      lifestyle: 3,
      symptoms: 1,
      labs: 1,
    },
    simple: 'Daily energy and recovery between activities.',
    detailed:
      'Influenced by nutrient availability (B-complex, magnesium, CoQ10), sleep quality, and oxidative stress load. Steady routines improve ATP resilience.',
    counselorNote: 'Keep up the morning pack consistency!',
  },
  {
    key: 'Autoimmune',
    label: 'Autoimmune',
    score: 58,
    status: 'attention',
    trend: 'down',
    contributors: {
      adherence: 2,
      food: -3,
      lifestyle: -2,
      symptoms: -3,
      labs: -1,
    },
    simple: 'Immune system balance and inflammation control.',
    detailed:
      'Reflects immune regulation, inflammatory markers, and stress response. Food sensitivities, sleep disruption, and missed doses can impact this axis.',
    counselorNote: "We noticed increased symptoms - let's review your recent meals and sleep.",
  },
  {
    key: 'Detox',
    label: 'Detox/Liver',
    score: 68,
    status: 'stable',
    trend: 'flat',
    contributors: {
      adherence: 4,
      food: 1,
      lifestyle: 2,
      symptoms: 0,
      labs: 0,
    },
    simple: 'Helps process and clear toxins from the body.',
    detailed:
      'Liver and kidney pathways supported by hydration, specific nutrients (milk thistle, NAC), and avoiding heavy/fried foods. Consistent hydration is key.',
  },
  {
    key: 'Neuro',
    label: 'Neuro-immune',
    score: 64,
    status: 'stable',
    trend: 'flat',
    contributors: {
      adherence: 3,
      food: 0,
      lifestyle: 1,
      symptoms: 1,
      labs: 0,
    },
    simple: 'Brain-immune connection, focus, and calm.',
    detailed:
      'Vagal tone, neurotransmitter balance, and stress resilience. Breathwork, magnesium, and omega-3s support this axis. Sleep quality is critical.',
  },
  {
    key: 'Cardio',
    label: 'Cardiometabolic',
    score: 70,
    status: 'improving',
    trend: 'up',
    contributors: {
      adherence: 5,
      food: 3,
      lifestyle: 2,
      symptoms: 1,
      labs: 1,
    },
    simple: 'Heart health, blood sugar balance, and circulation.',
    detailed:
      'Reflects cardiovascular health, glucose regulation, and lipid balance. Fiber, movement, and avoiding late heavy meals support metabolic health.',
  },
  {
    key: 'Renal',
    label: 'Renal',
    score: 65,
    status: 'stable',
    trend: 'flat',
    contributors: {
      adherence: 3,
      food: 1,
      lifestyle: 1,
      symptoms: 0,
      labs: 0,
    },
    simple: 'Kidney function and fluid balance.',
    detailed:
      'Kidney health supported by hydration, mineral balance (sodium/potassium), and avoiding excessive protein loads. Adequate water intake is essential.',
  },
];

// Mock weekly insights
export const mockTerrainInsights: string[] = [
  'Gut trending up with steadier lunches.',
  'Late dinners slowed Hormone balance.',
  'Mitochondria improving with consistent morning pack.',
];

// Mock red flag (null for now)
export const mockRedFlag: RedFlag | null = null;

// Protocol & Stock types
export type Form = 'capsule' | 'powder' | 'sachet' | 'pack';
export type LeftoverAction = 'carry' | 'retire' | 'swap';

export interface StockItem {
  id: string;
  name: string;
  form: Form;
  dosePerDay: number;
  qtyOnHand: number;
  daysRemaining: number;
  lot: string;
  expiryISO: string;
  axisTags: AxisKey[];
  instructions: string;
  knowledge: {
    simple: string;
    detailed: string;
    origin?: string;
  };
  counselorWhyNow?: string;
  opened: boolean;
}

export interface ProtocolMeta {
  version: number;
  day: number;
  cycleLength: number;
  nextChangeoverETA: number;
  changeoverPrepared: boolean;
}

export interface TravelPrep {
  tripDays: number;
  dailyPacksNeeded: number;
  totalNeeded: number;
  prepared: boolean;
}

export interface LeftoverPlan {
  itemId: string;
  action: LeftoverAction;
  note: string;
  acknowledged: boolean;
}

export interface LeftoverItem {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  quantity: number;
  fromVersion: number;
  action: LeftoverAction | null;
}

export interface Leftovers {
  hasLeftovers: boolean;
  changeoverDate: string | null;
  items: LeftoverItem[];
}

// Mock Protocol & Stock data
export const mockProtocolMeta: ProtocolMeta = {
  version: 3,
  day: 8,
  cycleLength: 30,
  nextChangeoverETA: 22,
  changeoverPrepared: true,
};

export const mockStockItems: StockItem[] = [
  {
    id: 'stock-1',
    name: 'Evening Pack B',
    form: 'pack',
    dosePerDay: 1,
    qtyOnHand: 18,
    daysRemaining: 18,
    lot: 'AB132',
    expiryISO: '2026-01-15',
    axisTags: ['Gut', 'Mito', 'Neuro'],
    instructions: 'after dinner',
    knowledge: {
      simple: 'Supports calm digestion and steady evening energy.',
      detailed:
        'Fermented B-complex and magnesium aid mitochondrial ATP production, reduce oxidative stress, and support Gut axis resilience. Works synergistically with balanced fiber and hydration.',
      origin: 'Plant-fermented B-complex, chelated magnesium',
    },
    counselorWhyNow: 'Included due to evening energy dips this month.',
    opened: true,
  },
  {
    id: 'stock-2',
    name: 'Morning Capsule Set',
    form: 'capsule',
    dosePerDay: 2,
    qtyOnHand: 48,
    daysRemaining: 24,
    lot: 'CD245',
    expiryISO: '2026-03-20',
    axisTags: ['Hormone', 'Autoimmune', 'Detox'],
    instructions: 'with breakfast',
    knowledge: {
      simple: 'Helps hormone balance and immune regulation.',
      detailed:
        'Contains adaptogenic herbs, vitamin D3, and selenium to support endocrine function, reduce inflammatory markers, and enhance detoxification pathways.',
      origin: 'Whole-food vitamin D3, organic ashwagandha',
    },
    counselorWhyNow: 'Supporting stress response and immune stability.',
    opened: true,
  },
  {
    id: 'stock-3',
    name: 'Fiber Powder Blend',
    form: 'powder',
    dosePerDay: 1,
    qtyOnHand: 10,
    daysRemaining: 10,
    lot: 'EF356',
    expiryISO: '2025-12-10',
    axisTags: ['Gut', 'Cardio'],
    instructions: 'morning, with water',
    knowledge: {
      simple: 'Supports digestive rhythm and metabolic health.',
      detailed:
        'Prebiotic fiber blend promotes microbiome diversity, regulates glucose response, and supports cardiovascular health through SCFA production.',
      origin: 'Organic acacia, inulin, psyllium husk',
    },
    opened: false,
  },
];

export const mockTravelPrep: TravelPrep = {
  tripDays: 10,
  dailyPacksNeeded: 2,
  totalNeeded: 20,
  prepared: false,
};

export const mockLeftovers: LeftoverPlan[] = [
  {
    itemId: 'stock-1',
    action: 'carry',
    note: 'Finish remaining 18 packs before starting replacement.',
    acknowledged: false,
  },
  {
    itemId: 'stock-3',
    action: 'retire',
    note: 'Stop now. Return unopened pack(s).',
    acknowledged: false,
  },
];

export const mockLeftoversData: Leftovers = {
  hasLeftovers: true, // Set to true to test, false for no leftovers state
  changeoverDate: '2024-09-01',
  items: [
    {
      id: 'leftover-1',
      name: 'Old Morning Pack',
      dosage: '2 capsules',
      frequency: '1x daily',
      quantity: 15,
      fromVersion: 2,
      action: null,
    },
    {
      id: 'leftover-2',
      name: 'Previous Evening Blend',
      dosage: '3 capsules',
      frequency: '1x daily',
      quantity: 8,
      fromVersion: 2,
      action: null,
    },
  ],
};

// Engagement & Coaching types
export type EngagementView = 'simple' | 'detailed';

export type NudgeTrigger =
  | 'missed_doses_2_in_48h'
  | 'fas_below_50_5days'
  | 'post_changeover_d1'
  | 'post_changeover_d3'
  | 'low_hydration_by_7pm'
  | 'sleep_irregular_3nights';

export interface WeeklySummary {
  weekOfISO: string;
  wins: string[];
  focuses: string[];
  adherencePct: number;
  fas: number;
  hms: { score: number; trend: TrendDirection };
  counselorNote?: string;
  draftBySystem: boolean;
  approvedAtISO?: string | null;
}

export interface MonthlyReview {
  monthLabel: string;
  adherenceWeekly: number[];
  fasSeries: number[];
  hms: { score: number; trend: TrendDirection; focusLine: string };
  symptomLifestyle: string[];
  axes: Array<{ key: AxisKey; status: AxisStatus }>;
  nextChangeoverETA: number;
  nextLabETA?: number;
  counselorNextSteps: string[];
  draftBySystem: boolean;
  approvedAtISO?: string | null;
}

export interface NudgeRule {
  key: NudgeTrigger;
  label: string;
  enabled: boolean;
  defaultMessageSimple: string;
  defaultMessageDetailed: string;
}

export interface NudgeDraft {
  id: string;
  subscriberId: string;
  subscriberName: string;
  trigger: NudgeTrigger;
  messageSimple: string;
  messageDetailed: string;
  status: 'pending' | 'approved' | 'sent' | 'dismissed';
  createdAtISO: string;
  sentAtISO?: string | null;
  openedAt?: string | null;
}

export interface Script {
  id: string;
  category: 'travel' | 'flare' | 'pause' | 'late_dinner' | 'hydration' | 'changeover';
  title: string;
  short: string;
  expanded: string;
  tokens?: string[];
}

// Mock Engagement data
export const mockWeeklySummary: WeeklySummary = {
  weekOfISO: '2025-09-29',
  wins: ['5-day morning streak', 'Dinner earlier x3', 'Hydration goal met x4'],
  focuses: ['2 earlier dinners', '+2 glasses water/day'],
  adherencePct: 86,
  fas: 68,
  hms: { score: 74, trend: 'flat' },
  counselorNote: 'Great momentum! Keep the morning routine going.',
  draftBySystem: false,
  approvedAtISO: '2025-10-02T10:00:00Z',
};

export const mockMonthlyReview: MonthlyReview = {
  monthLabel: 'September 2025',
  adherenceWeekly: [82, 84, 79, 86],
  fasSeries: [65, 66, 68, 67, 70, 69, 71, 72],
  hms: {
    score: 74,
    trend: 'flat',
    focusLine: 'Steadier dinners = better mornings',
  },
  symptomLifestyle: ['Energy ↑', 'Sleep irregular', 'Hydration avg 6/8'],
  axes: [
    { key: 'Gut', status: 'improving' },
    { key: 'Hormone', status: 'stable' },
    { key: 'Autoimmune', status: 'attention' },
    { key: 'Mito', status: 'improving' },
    { key: 'Detox', status: 'stable' },
    { key: 'Neuro', status: 'stable' },
    { key: 'Cardio', status: 'improving' },
    { key: 'Renal', status: 'stable' },
  ],
  nextChangeoverETA: 20,
  nextLabETA: 55,
  counselorNextSteps: ['Earlier dinner 2x', 'Hydration +2 glasses'],
  draftBySystem: false,
  approvedAtISO: '2025-10-01T14:00:00Z',
};

export const mockNudgeRules: NudgeRule[] = [
  {
    key: 'missed_doses_2_in_48h',
    label: 'Missed 2+ doses in 48h',
    enabled: true,
    defaultMessageSimple: 'Missed a couple steps - today is a fresh start.',
    defaultMessageDetailed:
      'Missed a couple steps - today is a fresh start. Need a simpler plan?',
  },
  {
    key: 'fas_below_50_5days',
    label: 'FAS below 50% for 5 days',
    enabled: true,
    defaultMessageSimple: 'Meals were richer this week - try lighter swaps.',
    defaultMessageDetailed:
      'Meals were richer this week - try two lighter dinners to rebalance.',
  },
  {
    key: 'post_changeover_d1',
    label: 'Post-changeover Day 1 check-in',
    enabled: true,
    defaultMessageSimple: "How's the new plan feeling?",
    defaultMessageDetailed: "How's the new plan feeling? Anything uncomfortable?",
  },
  {
    key: 'post_changeover_d3',
    label: 'Post-changeover Day 3 check-in',
    enabled: true,
    defaultMessageSimple: 'Check-in - still feeling okay?',
    defaultMessageDetailed: 'Check-in - still feeling okay with the new routine?',
  },
  {
    key: 'low_hydration_by_7pm',
    label: 'Low hydration by 7pm',
    enabled: true,
    defaultMessageSimple: 'A couple glasses now will help.',
    defaultMessageDetailed:
      'A couple of glasses now will support calmer evening energy.',
  },
  {
    key: 'sleep_irregular_3nights',
    label: 'Sleep irregular 3+ nights',
    enabled: true,
    defaultMessageSimple: 'Try a lighter dinner tonight.',
    defaultMessageDetailed:
      'Try a lighter dinner and 10-minute wind-down tonight.',
  },
];

export const mockNudgeDrafts: NudgeDraft[] = [
  {
    id: 'nudge-1',
    subscriberId: 'sub-1',
    subscriberName: 'Alex Kumar',
    trigger: 'fas_below_50_5days',
    messageSimple: 'Meals were richer this week - try lighter swaps.',
    messageDetailed:
      'Meals were richer this week - try two lighter dinners to rebalance.',
    status: 'pending',
    createdAtISO: '2025-10-03T09:00:00Z',
  },
  {
    id: 'nudge-2',
    subscriberId: 'sub-1',
    subscriberName: 'Alex Kumar',
    trigger: 'post_changeover_d1',
    messageSimple: "How's the new plan feeling?",
    messageDetailed: "How's the new plan feeling? Anything uncomfortable?",
    status: 'pending',
    createdAtISO: '2025-10-04T08:00:00Z',
  },
  {
    id: 'nudge-3',
    subscriberId: 'sub-2',
    subscriberName: 'Jordan Lee',
    trigger: 'low_hydration_by_7pm',
    messageSimple: 'A couple glasses now will help.',
    messageDetailed:
      'A couple of glasses now will support calmer evening energy.',
    status: 'sent',
    createdAtISO: '2025-10-02T19:00:00Z',
    sentAtISO: '2025-10-02T19:05:00Z',
    openedAt: '2025-10-02T19:30:00Z',
  },
];

export const mockScripts: Script[] = [
  {
    id: 'script-1',
    category: 'travel',
    title: 'Travel Prep Guidance',
    short: 'Pack {eveningPackName} for each night. Stick to familiar meals.',
    expanded:
      'For {tripDays} days, pack {eveningPackName} for each night and morning capsules for mornings. Stick to familiar meals when possible, and keep hydration steady. Message me if you need adjustments.',
    tokens: ['{eveningPackName}', '{tripDays}'],
  },
  {
    id: 'script-2',
    category: 'flare',
    title: 'Flare Simplified Plan',
    short: 'Simplify to core items. Rest and gentle foods.',
    expanded:
      "During a flare, let's simplify to your core morning and evening packs. Focus on gentle, familiar foods and rest. We'll review in 3 days.",
  },
  {
    id: 'script-3',
    category: 'pause',
    title: 'Pause Acknowledgment',
    short: "Got it - paused {itemName}. We'll review soon.",
    expanded:
      "Got it - I've paused {itemName}. Let's check in during your next review to see if we can adjust or restart.",
    tokens: ['{itemName}'],
  },
  {
    id: 'script-4',
    category: 'late_dinner',
    title: 'Late Dinner Coaching',
    short: 'Earlier dinners will help morning energy.',
    expanded:
      "Moving dinner 1-2 hours earlier will support better sleep and morning energy. Even 2x this week makes a difference. What's one barrier we can address?",
  },
  {
    id: 'script-5',
    category: 'hydration',
    title: 'Hydration Encouragement',
    short: 'Try +2 glasses today.',
    expanded:
      "Hydration supports detox, energy, and digestion. Try adding 2 glasses before lunch and 1 mid-afternoon. You're doing great!",
  },
  {
    id: 'script-6',
    category: 'changeover',
    title: 'Changeover Explanation',
    short: 'New protocol starts {changeoverDate}.',
    expanded:
      "Your new protocol (v{version}) starts {changeoverDate}. We've adjusted based on your progress. Check the Leftover Manager for guidance on remaining items.",
    tokens: ['{changeoverDate}', '{version}'],
  },
];

// ========== Alerts & Escalations ==========

export type AlertSeverity = 'info' | 'warning' | 'critical';
export type AlertType =
  | 'missed_dose'
  | 'critical_pause'
  | 'stock_risk'
  | 'diet_slump'
  | 'red_flag';

export type AlertStatus = 'new' | 'acknowledged' | 'in_review' | 'resolved' | 'escalated';
export type AlertSource = 'system' | 'counselor' | 'subscriber';

export interface AlertContext {
  adherence7d?: number[];
  fas?: number;
  hmsTrend?: 'up' | 'flat' | 'down';
  pausedItems?: string[];
  stockRunwayDays?: number;
  nextChangeoverETA?: number;
  mealTagsRecent?: string[];
  redFlagNote?: string;
}

export interface AlertData {
  id: string;
  subscriberId: string;
  type: AlertType;
  severity: AlertSeverity;
  status: AlertStatus;
  title: string;
  message: string;
  triggeredAtISO: string;
  dueAtISO?: string;
  groupKey?: string;
  context: AlertContext;
  createdBy: AlertSource;
  lastUpdatedISO: string;
}

export interface CounselorActionLog {
  id: string;
  alertId: string;
  actor: 'counselor' | 'system';
  action:
    | 'acknowledge'
    | 'message_sent'
    | 'simplified_plan_on'
    | 'scheduled_followup'
    | 'escalated'
    | 'resolved'
    | 'reassigned';
  note?: string;
  timestampISO: string;
}

// Mock alert data
export const mockAlerts: AlertData[] = [
  {
    id: 'alert-1',
    subscriberId: 'sub-001',
    type: 'missed_dose',
    severity: 'warning',
    status: 'new',
    title: 'Missed steps',
    message: 'We noticed a small break. Your counselor may check in.',
    triggeredAtISO: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2h ago
    context: {
      adherence7d: [100, 100, 50, 50, 0, 0, 0],
      fas: 68,
      hmsTrend: 'down',
    },
    createdBy: 'system',
    lastUpdatedISO: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'alert-2',
    subscriberId: 'sub-001',
    type: 'critical_pause',
    severity: 'critical',
    status: 'new',
    title: 'Important item paused',
    message: 'Your counselor will review this.',
    triggeredAtISO: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), // 1h ago
    dueAtISO: new Date(Date.now() + 1 * 60 * 60 * 1000).toISOString(), // Due in 1h
    context: {
      pausedItems: ['Evening Pack B'],
      adherence7d: [100, 100, 100, 75, 50, 0, 0],
    },
    createdBy: 'system',
    lastUpdatedISO: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'alert-3',
    subscriberId: 'sub-002',
    type: 'stock_risk',
    severity: 'warning',
    status: 'acknowledged',
    title: 'Stock running low',
    message: "Items may end before the next update - let's review together.",
    triggeredAtISO: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1d ago
    context: {
      stockRunwayDays: 5,
      nextChangeoverETA: 10,
    },
    createdBy: 'system',
    lastUpdatedISO: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'alert-4',
    subscriberId: 'sub-003',
    type: 'diet_slump',
    severity: 'info',
    status: 'new',
    title: 'Meals were richer this week',
    message: 'Meals were richer this week - try two lighter dinners.',
    triggeredAtISO: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), // 3h ago
    context: {
      fas: 48,
      mealTagsRecent: ['late', 'fried', 'outside', 'heavy', 'late'],
    },
    createdBy: 'system',
    lastUpdatedISO: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'alert-5',
    subscriberId: 'sub-004',
    type: 'red_flag',
    severity: 'critical',
    status: 'new',
    title: 'Important symptom detected',
    message: 'We noticed something important. Please seek care if symptoms persist.',
    triggeredAtISO: new Date(Date.now() - 30 * 60 * 1000).toISOString(), // 30m ago
    dueAtISO: new Date(Date.now() + 90 * 60 * 1000).toISOString(), // Due in 1.5h (2h SLA from trigger)
    context: {
      redFlagNote: 'Subscriber reported bleeding/fainting symptoms',
      hmsTrend: 'down',
    },
    createdBy: 'system',
    lastUpdatedISO: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
  },
];

export const mockAlertLogs: CounselorActionLog[] = [
  {
    id: 'log-1',
    alertId: 'alert-3',
    actor: 'counselor',
    action: 'acknowledge',
    timestampISO: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'log-2',
    alertId: 'alert-3',
    actor: 'counselor',
    action: 'message_sent',
    note: 'Reached out to review stock levels and upcoming changeover',
    timestampISO: new Date(Date.now() - 12 * 60 * 60 * 1000 + 5 * 60 * 1000).toISOString(),
  },
];

// ========== Knowledge Hub ==========

export type Format = 'article' | 'audio' | 'video';
export type Lang = 'en' | 'hi' | 'gu';
export type ModeType = 'farali' | 'travel' | 'flare';

export interface KnowledgeItem {
  id: string;
  title: string;
  axis: AxisKey[];
  modes?: ModeType[];
  format: Format;
  durationMins: number;
  languages: Lang[];
  simple: Partial<Record<Lang, string>>;
  detailed: Partial<Record<Lang, string>>;
  keyTakeaways: Partial<Record<Lang, string[]>>;
  cmsId?: string;
  approved: boolean;
}

export interface Playlist {
  id: string;
  title: string;
  description: string;
  axis: AxisKey[];
  languages: Lang[];
  items: string[];
  mustWatchIds?: string[];
  assignedTo?: string[];
  cohort?: string;
  publishedAtISO?: string;
}

export interface Bookmark {
  itemId: string;
  addedAtISO: string;
}

export interface Completion {
  itemId: string;
  completedAtISO: string;
}

// Mock Knowledge Items
export const mockKnowledgeItems: KnowledgeItem[] = [
  {
    id: 'ki-1',
    title: 'Earlier Dinners 101',
    axis: ['Hormone', 'Gut'],
    format: 'article',
    durationMins: 8,
    languages: ['en', 'hi'],
    simple: {
      en: `# Earlier Dinners 101

Eating dinner 2-3 hours before bed helps your body digest better and sleep deeper.

## Why it matters
When you eat late, your body is still working to digest food when you lie down. This can cause:
- Restless sleep
- Morning fatigue
- Digestive discomfort

## Simple steps
1. Aim for dinner by 7-8 PM
2. Keep it light if eating later
3. Allow 2 hours before bed

Even shifting dinner earlier by just 1 hour makes a difference. Start small!`,
      hi: `# जल्दी रात का खाना 101

सोने से 2-3 घंटे पहले रात का खाना खाने से आपके शरीर को बेहतर पचाने और गहरी नींद लेने में मदद मिलती है।

## यह क्यों महत्वपूर्ण है
जब आप देर से खाते हैं, तो आपका शरीर अभी भी भोजन पचाने में लगा होता है। इससे हो सकता है:
- बेचैन नींद
- सुबह थकान
- पाचन असुविधा

## सरल कदम
1. शाम 7-8 बजे तक रात का खाना खाने का लक्ष्य रखें
2. देर से खाने पर हल्का रखें
3. सोने से 2 घंटे पहले खाना खत्म करें

रात के खाने को सिर्फ 1 घंटे पहले करने से भी फर्क पड़ता है।`,
    },
    detailed: {
      en: `# Earlier Dinners 101: The Science Behind Better Sleep

Timing your last meal of the day has profound effects on your hormonal balance, digestion, and sleep quality.

## The circadian rhythm connection
Your digestive system follows a natural rhythm. Digestive enzymes and stomach acid production peak earlier in the day. By evening, your body begins shifting into repair mode.

## What happens when you eat late
- **Insulin resistance**: Late meals spike blood sugar when insulin sensitivity is lower
- **Melatonin disruption**: Eating suppresses melatonin, your sleep hormone
- **Digestive stress**: Lying down with a full stomach causes reflux and discomfort
- **Poor sleep architecture**: Your body can't enter deep sleep while digesting

## Optimal timing
Aim to finish dinner 3 hours before bed. For most people:
- Target: 6:30-7:30 PM
- Latest: 8 PM
- Bedtime: 10-11 PM

## Making it work
1. **Prep ahead**: Cook earlier or use leftovers
2. **Light if late**: If you must eat late, keep it small and easy to digest
3. **Track it**: Notice how you feel in the morning after early vs late dinners
4. **Gradual shift**: Move dinner 30 minutes earlier each week

Even small changes compound over time.`,
      hi: `# जल्दी रात का खाना 101: बेहतर नींद के पीछे का विज्ञान

दिन के आखिरी भोजन का समय आपके हार्मोनल संतुलन, पाचन और नींद की गुणवत्ता पर गहरा प्रभाव डालता है।

## सर्कैडियन रिदम कनेक्शन
आपका पाचन तंत्र एक प्राकृतिक लय का पालन करता है। पाचन एंजाइम और पेट का एसिड उत्पादन दिन में पहले चरम पर होता है।

## देर से खाने पर क्या होता है
- **इंसुलिन प्रतिरोध**: देर से भोजन रक्त शर्करा को बढ़ाता है
- **मेलाटोनिन व्यवधान**: खाना नींद हार्मोन को दबाता है
- **पाचन तनाव**: भरे पेट के साथ लेटने से रिफ्लक्स होता है
- **खराब नींद**: पचाते समय शरीर गहरी नींद में नहीं जा सकता

## इष्टतम समय
सोने से 3 घंटे पहले रात का खाना खत्म करने का लक्ष्य रखें। ज्यादातर लोगों के लिए:
- लक्ष्य: शाम 6:30-7:30
- नवीनतम: शाम 8 बजे
- सोने का समय: रात 10-11 बजे`,
    },
    keyTakeaways: {
      en: [
        'Eat dinner 2-3 hours before bed for better sleep',
        'Late meals disrupt hormones and digestion',
        'Even 1 hour earlier makes a difference',
      ],
      hi: [
        'बेहतर नींद के लिए सोने से 2-3 घंटे पहले रात का खाना खाएं',
        'देर से भोजन हार्मोन और पाचन को बाधित करता है',
        '1 घंटे पहले खाने से भी फर्क पड़ता है',
      ],
    },
    cmsId: 'cms-article-001',
    approved: true,
  },
  {
    id: 'ki-2',
    title: '5-min Breathing for Meal Calm',
    axis: ['Neuro'],
    format: 'audio',
    durationMins: 5,
    languages: ['en', 'gu'],
    simple: {
      en: `# 5-Minute Breathing for Meal Calm

A quick breathing practice to help you relax before meals and improve digestion.

## Why breathe before eating
Your nervous system affects digestion. When stressed, your body can't digest well. This simple practice activates your "rest and digest" mode.

## The practice
1. Sit comfortably
2. Close your eyes
3. Breathe in for 4 counts
4. Hold for 2 counts
5. Breathe out for 6 counts
6. Repeat 8-10 times

Do this right before meals for best results.`,
      gu: `# ભોજન શાંતિ માટે 5 મિનિટનો શ્વાસ

ભોજન પહેલાં આરામ કરવા અને પાચન સુધારવા માટે એક ઝડપી શ્વાસ અભ્યાસ।

## ખાતા પહેલાં શ્વાસ કેમ લો
તમારી નર્વસ સિસ્ટમ પાચનને અસર કરે છે। તણાવમાં, તમારું શરીર સારી રીતે પચાવી શકતું નથી।

## અભ્યાસ
1. આરામથી બેસો
2. તમારી આંખો બંધ કરો
3. 4 ગણતરી માટે શ્વાસ લો
4. 2 ગણતરી માટે રોકો
5. 6 ગણતરી માટે શ્વાસ બહાર કાઢો
6. 8-10 વખત પુનરાવર્તન કરો`,
    },
    detailed: {
      en: `# 5-Minute Breathing for Meal Calm: Activate Your Parasympathetic

This evidence-based breathing technique shifts your nervous system from "fight or flight" to "rest and digest" mode, optimizing your body for nutrient absorption.

## The autonomic nervous system
Your nervous system has two modes:
- **Sympathetic**: Fight/flight, stress response, digestion shuts down
- **Parasympathetic**: Rest/digest, calm state, optimal digestion

Most of us eat while stressed or distracted, keeping us in sympathetic mode.

## Box breathing technique
This is a 4-2-6 pattern (modified box breath):
1. **Inhale** through nose for 4 counts
2. **Hold** for 2 counts
3. **Exhale** through mouth for 6 counts (longer exhale activates vagus nerve)
4. **Repeat** 8-10 cycles (about 5 minutes)

## Science-backed benefits
- Activates vagal tone (parasympathetic)
- Lowers cortisol and heart rate
- Increases digestive enzyme secretion
- Reduces bloating and discomfort
- Improves nutrient absorption by 20-30%

## When to practice
- 5 minutes before each meal
- Especially important before dinner
- Can also help after meals if feeling bloated

## Pro tips
- Do this seated at your dining spot
- Use a timer or guided audio
- Notice the difference in how food tastes and digests
- Pair with gratitude practice for compound benefits`,
      gu: `# ભોજન શાંતિ માટે 5 મિનિટનો શ્વાસ

આ પુરાવા-આધારિત શ્વાસ તકનીક તમારી નર્વસ સિસ્ટમને બદલે છે।

## ઓટોનોમિક નર્વસ સિસ્ટમ
તમારી નર્વસ સિસ્ટમમાં બે મોડ છે:
- **સિમ્પેથેટિક**: લડાઈ/ઉડાન, તણાવ પ્રતિસાદ
- **પેરાસિમ્પેથેટિક**: આરામ/પાચન, શાંત સ્થિતિ

## બોક્સ શ્વાસ તકનીક
આ 4-2-6 પેટર્ન છે:
1. નાક દ્વારા 4 ગણતરી માટે શ્વાસ લો
2. 2 ગણતરી માટે રોકો
3. મોં દ્વારા 6 ગણતરી માટે શ્વાસ બહાર કાઢો
4. 8-10 ચક્ર પુનરાવર્તન કરો`,
    },
    keyTakeaways: {
      en: [
        'Breathing activates "rest and digest" mode',
        'Practice 5 minutes before meals',
        'Improves digestion and nutrient absorption',
      ],
      gu: [
        'શ્વાસ "આરામ અને પાચન" મોડને સક્રિય કરે છે',
        'ભોજન પહેલાં 5 મિનિટ અભ્યાસ કરો',
        'પાચન અને પોષક તત્વો શોષણ સુધારે છે',
      ],
    },
    approved: true,
  },
  {
    id: 'ki-3',
    title: 'Hydration Wins',
    axis: ['Cardio', 'Gut'],
    format: 'video',
    durationMins: 6,
    languages: ['en', 'hi'],
    simple: {
      en: `# Hydration Wins

Water is essential for energy, digestion, and clear thinking.

## Daily goal
Aim for 8-10 glasses (2-2.5 liters) spread throughout the day.

## Best timing
- 2 glasses upon waking
- 1 glass before each meal
- Sip between meals
- Less after 7 PM to avoid night waking

## Signs you need more
- Dark yellow urine
- Afternoon fatigue
- Headaches
- Dry skin

Keep a water bottle nearby as a reminder!`,
      hi: `# हाइड्रेशन जीत

पानी ऊर्जा, पाचन और स्पष्ट सोच के लिए आवश्यक है।

## दैनिक लक्ष्य
दिन भर में 8-10 गिलास (2-2.5 लीटर) का लक्ष्य रखें।

## सर्वोत्तम समय
- जागने पर 2 गिलास
- प्रत्येक भोजन से पहले 1 गिलास
- भोजन के बीच घूंट-घूंट पिएं
- रात को जागने से बचने के लिए शाम 7 बजे के बाद कम

## संकेत कि आपको और चाहिए
- गहरा पीला मूत्र
- दोपहर की थकान
- सिरदर्द
- सूखी त्वचा`,
    },
    detailed: {
      en: `# Hydration Wins: The Foundation of Every Terrain Axis

Proper hydration is the single most impactful habit for supporting all eight terrain axes. Here's why and how to optimize it.

## Why hydration matters across all axes
- **Gut**: Water aids digestion, prevents constipation, supports mucus lining
- **Mito**: Cells need water for ATP production and energy metabolism
- **Cardio**: Blood volume, pressure, and circulation depend on hydration
- **Neuro**: Brain is 75% water; dehydration impairs cognition and mood
- **Detox**: Liver and kidneys need water to process and eliminate toxins
- **Hormonal**: Hormone transport and receptor sensitivity require hydration
- **Immune**: Lymph fluid and white blood cell function depend on water
- **Autoimmune**: Hydration reduces inflammatory markers

## Optimal intake
Base need: 30-35 ml per kg body weight
- 60 kg person: 1.8-2.1 L
- 70 kg person: 2.1-2.5 L
- 80 kg person: 2.4-2.8 L

Add more if:
- Exercising (+ 500-1000 ml)
- Hot climate (+ 500 ml)
- Taking certain supplements (+ 250 ml)

## Strategic timing
**Morning surge** (6-9 AM):
- 500 ml upon waking (rehydrates overnight losses)
- Another 250 ml with morning pack

**Pre-meal hydration** (15 min before):
- 250 ml before each meal
- Aids digestion without diluting stomach acid

**Between meals**:
- Sip 100-150 ml every hour
- Avoid chugging large amounts

**Evening taper** (after 7 PM):
- Reduce to sips only
- Prevents nighttime urination

## Quality matters
- Room temperature or warm (easier absorption)
- Add pinch of salt if exercising
- Herbal teas count
- Avoid ice-cold water (shocks digestion)

## Track your wins
Monitor urine color:
- Pale yellow: optimal
- Clear: overhydrated (slow down)
- Dark yellow: need more

Notice improvements:
- Energy at 3 PM
- Clearer skin in 7 days
- Better digestion
- Fewer headaches`,
      hi: `# हाइड्रेशन जीत: हर टेरेन एक्सिस की नींव

उचित हाइड्रेशन सभी आठ टेरेन एक्सिस का समर्थन करने के लिए सबसे प्रभावशाली आदत है।

## सभी एक्सिस में हाइड्रेशन क्यों महत्वपूर्ण है
- **आंत**: पानी पाचन में मदद करता है
- **माइटो**: कोशिकाओं को एटीपी उत्पादन के लिए पानी चाहिए
- **कार्डियो**: रक्त मात्रा और परिसंचरण हाइड्रेशन पर निर्भर
- **न्यूरो**: मस्तिष्क 75% पानी है
- **डिटॉक्स**: लीवर और किडनी को पानी चाहिए

## इष्टतम सेवन
आधार आवश्यकता: प्रति किलो शरीर के वजन 30-35 मिली
- 60 किलो व्यक्ति: 1.8-2.1 L
- 70 किलो व्यक्ति: 2.1-2.5 L
- 80 किलो व्यक्ति: 2.4-2.8 L`,
    },
    keyTakeaways: {
      en: [
        'Drink 8-10 glasses daily for all terrain axes',
        'Time it right: morning surge, pre-meal, taper evening',
        'Track urine color for optimal hydration',
      ],
      hi: [
        'सभी टेरेन एक्सिस के लिए रोजाना 8-10 गिलास पिएं',
        'सही समय: सुबह, भोजन से पहले, शाम कम',
        'इष्टतम हाइड्रेशन के लिए मूत्र रंग ट्रैक करें',
      ],
    },
    cmsId: 'cms-video-001',
    approved: true,
  },
  {
    id: 'ki-4',
    title: 'Farali Foods Explained',
    axis: ['Gut'],
    modes: ['farali'],
    format: 'article',
    durationMins: 7,
    languages: ['en', 'gu'],
    simple: {
      en: `# Farali Foods Explained

Farali (fasting) foods are easy to digest and give your gut a break during spiritual fasts.

## What to eat
- Sabudana (tapioca)
- Sweet potato
- Nuts (peanuts, cashews)
- Sendha namak (rock salt)
- Rajgira flour
- Fruits
- Milk products

## What to avoid
- Regular grains (wheat, rice)
- Regular salt
- Onion and garlic
- All lentils and beans

## Tips
- Keep it light
- Don't overeat fried farali snacks
- Stay hydrated
- Listen to your body`,
      gu: `# ફરાળી ખોરાક સમજાવ્યો

ફરાળી (ઉપવાસ) ખોરાક પચાવવામાં સરળ છે અને આધ્યાત્મિક ઉપવાસ દરમિયાન તમારા આંતરડાને આરામ આપે છે।

## શું ખાવું
- સાબુદાણા
- શક્કરીયા
- બદામ (મગફળી, કાજુ)
- સેંધા મીઠું
- રાજગરો લોટ
- ફળો
- દૂધ ઉત્પાદનો

## શું ટાળવું
- નિયમિત અનાજ (ઘઉં, ચોખા)
- નિયમિત મીઠું
- ડુંગળી અને લસણ
- બધા દાળ અને કઠોળ

## ટીપ્સ
- તેને હળવું રાખો
- તળેલા ફરાળી નાસ્તા વધુ ન ખાવા
- હાઇડ્રેટેડ રહો
- તમારા શરીરને સાંભળો`,
    },
    detailed: {
      en: `# Farali Foods Explained: Digestive Rest During Fasts

Farali foods follow ancient principles of giving your digestive system periodic rest while maintaining energy and nutrition.

## The philosophy
During Hindu fasting periods (Navratri, Ekadashi, etc.), certain foods are avoided to:
- Give the gut microbiome a break from complex digestion
- Reduce inflammation
- Support spiritual practices
- Reset digestion

## Allowed foods (Farali)
**Grains & flours**:
- Sabudana (tapioca pearls)
- Rajgira (amaranth)
- Singhara (water chestnut flour)
- Samo rice (barnyard millet)

**Vegetables**:
- Potatoes
- Sweet potatoes
- Pumpkin
- Raw banana
- Cucumber
- Tomatoes (some traditions)

**Proteins & fats**:
- Peanuts
- Cashews
- Almonds
- Dairy (milk, yogurt, paneer)
- Ghee

**Seasonings**:
- Sendha namak (rock salt) only
- Black pepper
- Cumin
- Green chili
- Ginger

**Fruits**: All allowed

## Avoided foods
- Regular grains (wheat, rice, oats)
- Regular table salt (iodized)
- Onion and garlic
- All lentils and beans
- Non-root vegetables (leafy greens in some traditions)

## Making it work for your protocol
**Farali mode adjustments**:
1. **Nutrients**: Take with farali-compatible foods (fruits, milk)
2. **Timing**: Keep morning and evening packs; adjust midday if needed
3. **Hydration**: Extra important; add coconut water
4. **Energy**: Include sweet potato, sabudana khichdi

**Common mistakes to avoid**:
- Overeating fried farali snacks (pakoras, chevdo)
- Not drinking enough water
- Skipping nutrients
- Going too low calorie

**Sample day**:
- Morning: Fruit + nuts + supplements with milk
- Midday: Sabudana khichdi or sweet potato sabzi
- Evening: Farali chevdo or roasted makhana
- Night: Light vegetable curry with kuttu roti + supplements

## Benefits when done right
- Gut rest and repair
- Reduced bloating
- Mental clarity
- Spiritual connection
- Reset for post-fast period`,
      gu: `# ફરાળી ખોરાક સમજાવ્યો: ઉપવાસ દરમિયાન પાચન આરામ

ફરાળી ખોરાક ઊર્જા અને પોષણ જાળવી રાખતા તમારા પાચન તંત્રને સામયિક આરામ આપવાના પ્રાચીન સિદ્ધાંતોને અનુસરે છે।

## ફિલોસોફી
હિન્દુ ઉપવાસના સમયગાળા દરમિયાન, અમુક ખોરાક ટાળવામાં આવે છે:
- આંતરડાના માઇક્રોબાયોમને જટિલ પાચનમાંથી આરામ આપવો
- બળતરા ઘટાડવી
- આધ્યાત્મિક પ્રથાઓને ટેકો આપવો

## મંજૂર ખોરાક (ફરાળી)
**અનાજ અને લોટ**:
- સાબુદાણા
- રાજગરો
- સિંઘાડા લોટ
- સામો ચોખા

**શાકભાજી**:
- બટાકા
- શક્કરીયા
- કોળું
- કાચા કેળા`,
    },
    keyTakeaways: {
      en: [
        'Farali foods are easy to digest during fasting',
        'Use rock salt, avoid regular grains and salt',
        'Continue supplements with farali-compatible foods',
      ],
      gu: [
        'ઉપવાસ દરમિયાન ફરાળી ખોરાક પચાવવામાં સરળ છે',
        'સેંધા મીઠું વાપરો, નિયમિત અનાજ ટાળો',
        'ફરાળી-સુસંગત ખોરાક સાથે સપ્લિમેન્ટ્સ ચાલુ રાખો',
      ],
    },
    approved: true,
  },
  {
    id: 'ki-5',
    title: 'Travel Nutrition Basics',
    axis: ['Gut', 'Immune'],
    modes: ['travel'],
    format: 'article',
    durationMins: 6,
    languages: ['en', 'hi'],
    simple: {
      en: `# Travel Nutrition Basics

Traveling can disrupt your routine. Here's how to stay on track.

## Pack your supplements
- Use our travel prep calculator
- Pack in clear bags for security
- Keep in carry-on, not checked luggage

## Food choices
- Stick to familiar foods when possible
- Avoid street food in new places
- Stay hydrated (bottled water)
- Don't skip meals

## Timing
- Try to eat at your usual times
- Take supplements as scheduled
- Get enough sleep

Small consistency makes a big difference!`,
      hi: `# यात्रा पोषण मूल बातें

यात्रा आपकी दिनचर्या को बाधित कर सकती है। ट्रैक पर बने रहने का तरीका यहां दिया गया है।

## अपने सप्लीमेंट्स पैक करें
- हमारे ट्रैवल प्रेप कैलकुलेटर का उपयोग करें
- सुरक्षा के लिए स्पष्ट बैग में पैक करें
- कैरी-ऑन में रखें, चेक किए गए सामान में नहीं

## भोजन विकल्प
- जब संभव हो तो परिचित खाद्य पदार्थों पर टिके रहें
- नई जगहों पर स्ट्रीट फूड से बचें
- हाइड्रेटेड रहें (बोतलबंद पानी)
- भोजन न छोड़ें

## समय
- अपने सामान्य समय पर खाने की कोशिश करें
- निर्धारित समय पर सप्लीमेंट लें
- पर्याप्त नींद लें`,
    },
    detailed: {
      en: `# Travel Nutrition Basics: Maintaining Protocol On The Go

Travel disrupts routine, sleep, and access to familiar foods. Here's how to minimize impact on your protocol and terrain.

## Pre-travel preparation (1 week before)
1. **Use Travel Prep tool**: Calculates exact packs needed
2. **Pack strategically**:
   - Clear ziplock bags (TSA-friendly)
   - Label each day in travel journal
   - Keep in carry-on (never checked)
   - Bring 2 extra days' worth
3. **Download this guide**: For offline reference

## During travel
**Supplement timing**:
- Set phone alarms at usual times
- Take with bottled water
- Don't skip doses (affects terrain stability)

**Food principles**:
- **Familiar > exotic**: Stick to foods similar to home
- **Simple > complex**: Plain rice, grilled chicken, steamed vegetables
- **Cooked > raw**: Reduces gut burden in new environments
- **Packaged > street**: Minimize food poisoning risk

**Hydration strategy**:
- Bottled water only (check seal)
- Increase intake in flight (dry air)
- Avoid ice in drinks
- Herbal tea is safe if water boiled

**Sleep optimization**:
- Keep similar bedtime (within 1 hour)
- Use melatonin if crossing time zones
- Dark room, cool temperature
- Avoid alcohol (disrupts sleep and digestion)

## Common travel scenarios
**Flight**:
- Bring snacks (nuts, fruit, energy bars)
- Take supplements at scheduled time (not skipped)
- Walk every 2 hours
- Extra hydration

**Restaurant**:
- Ask for plain preparations
- Avoid heavy sauces and fried
- Request no onion/garlic if in flare mode
- Eat slowly, smaller portions

**New time zone**:
- Shift meal times gradually
- Take supplements at home-time for first 2 days
- Then switch to local time
- Melatonin 30 min before local bedtime

## Red flags to avoid
- Street food in first 3 days
- Tap water (including ice, salads washed in it)
- Buffets (food sitting out)
- Alcohol on empty stomach
- Skipping supplements "just this once"

## Return home
- Resume normal routine immediately
- Note any digestive changes
- Message counselor if issues persist
- Extra probiotics for 3 days post-travel

Travel is possible while maintaining protocol. Plan ahead and stay consistent!`,
      hi: `# यात्रा पोषण मूल बातें: चलते-फिरते प्रोटोकॉल बनाए रखना

यात्रा दिनचर्या, नींद और परिचित खाद्य पदार्थों तक पहुंच को बाधित करती है।

## यात्रा से पहले तैयारी (1 सप्ताह पहले)
1. **ट्रैवल प्रेप टूल का उपयोग करें**: सटीक पैक गणना करता है
2. **रणनीतिक रूप से पैक करें**:
   - स्पष्ट ज़िपलॉक बैग (TSA-अनुकूल)
   - यात्रा पत्रिका में प्रत्येक दिन लेबल करें
   - कैरी-ऑन में रखें (कभी चेक नहीं)
   - 2 अतिरिक्त दिनों की मात्रा लाएं

## यात्रा के दौरान
**सप्लीमेंट समय**:
- सामान्य समय पर फोन अलार्म सेट करें
- बोतलबंद पानी के साथ लें
- खुराक न छोड़ें

**खाद्य सिद्धांत**:
- **परिचित > विदेशी**: घर जैसे खाद्य पदार्थों पर टिके रहें
- **सरल > जटिल**: सादा चावल, ग्रिल्ड चिकन
- **पका हुआ > कच्चा**: नए वातावरण में आंत का बोझ कम करता है`,
    },
    keyTakeaways: {
      en: [
        'Pack supplements in carry-on with 2 extra days',
        'Choose familiar, simple, cooked foods',
        'Stay hydrated with bottled water only',
      ],
      hi: [
        'कैरी-ऑन में 2 अतिरिक्त दिनों के साथ सप्लीमेंट्स पैक करें',
        'परिचित, सरल, पका हुआ खाना चुनें',
        'केवल बोतलबंद पानी से हाइड्रेटेड रहें',
      ],
    },
    approved: true,
  },
];

// Mock Playlists
export const mockPlaylists: Playlist[] = [
  {
    id: 'pl-1',
    title: 'Week 1 Starter',
    description: 'Essential topics for your first week on the protocol',
    axis: ['Gut', 'Hormone', 'Neuro'],
    languages: ['en', 'hi'],
    items: ['ki-1', 'ki-3', 'ki-2', 'ki-5'],
    mustWatchIds: ['ki-1', 'ki-3'],
    assignedTo: ['sub-001'],
    publishedAtISO: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'pl-2',
    title: 'Dinner Timing Fix',
    description: 'Everything you need to shift your dinner earlier for better sleep and hormones',
    axis: ['Hormone', 'Gut'],
    languages: ['en', 'hi'],
    items: ['ki-1'],
    mustWatchIds: ['ki-1'],
    assignedTo: ['sub-001', 'sub-002'],
    publishedAtISO: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

// Mock Bookmarks and Completions
export const mockBookmarks: Bookmark[] = [
  {
    itemId: 'ki-1',
    addedAtISO: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    itemId: 'ki-3',
    addedAtISO: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export const mockCompletions: Completion[] = [
  {
    itemId: 'ki-3',
    completedAtISO: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    itemId: 'ki-2',
    completedAtISO: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
];
