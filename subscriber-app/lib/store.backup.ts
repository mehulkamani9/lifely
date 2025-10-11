import { create } from 'zustand';
import {
  mockSubscriber,
  mockHMS,
  mockTodayPlan,
  mockBadges,
  mockMode,
  mockDayPlan,
  mockBackfill,
  mockPlannedMeals,
  mockMealLogs,
  mockHydration,
  mockMacroInsights,
  mockMicroInsights,
  mockFAS,
  mockHMSTerrain,
  mockAxes,
  mockTerrainInsights,
  mockRedFlag,
  mockProtocolMeta,
  mockStockItems,
  mockTravelPrep,
  mockLeftovers,
  mockLeftoversData,
  type Subscriber,
  type HMS,
  type TodayAction,
  type Badges,
  type Mode,
  type DayPlan,
  type Backfill,
  type PlannedMeal,
  type MealLog,
  type HydrationDay,
  type MacroInsights,
  type MicroInsights,
  type FAS,
  type MealTimeLabel,
  type PlateScore,
  type MealTag,
  type HMSTerrain,
  type AxisScore,
  type RedFlag,
  type ProtocolMeta,
  type StockItem,
  type TravelPrep,
  type LeftoverPlan,
  mockWeeklySummary,
  mockMonthlyReview,
  mockNudgeRules,
  mockNudgeDrafts,
  mockScripts,
  type EngagementView,
  type WeeklySummary,
  type MonthlyReview,
  type NudgeRule,
  type NudgeDraft,
  type NudgeTrigger,
  type Script,
  mockAlerts,
  mockAlertLogs,
  type AlertData,
  type CounselorActionLog,
  mockKnowledgeItems,
  mockPlaylists,
  mockBookmarks,
  mockCompletions,
  type KnowledgeItem,
  type Playlist,
  type Bookmark,
  type Completion,
  type Lang,
  type Leftovers,
} from './mock';
import { calculateFAS } from './fasCalculator';
import { calculateHMS, calculateAxes, generateWeeklyInsights } from './terrainCalculator';

interface SubscriberStore {
  subscriber: Subscriber;
  hms: HMS;
  todayPlan: TodayAction[];
  badges: Badges;
  explanationMode: 'simple' | 'detailed';

  // Today's Guidance
  mode: Mode;
  dayPlan: DayPlan;
  backfill: Backfill;
  syncPending: boolean;

  // Meals & Food Engine
  plannedMeals: PlannedMeal[];
  mealLogs: MealLog[];
  hydration: Record<string, HydrationDay>;
  macroInsights: MacroInsights;
  microInsights: MicroInsights;
  fas: FAS;

  // Terrain & HMS
  hmsTerrain: HMSTerrain;
  axes: AxisScore[];
  terrainInsights: string[];
  redFlag: RedFlag | null;
  simpleDetailedPrefs: Record<string, 'simple' | 'detailed'>;

  // Protocol & Stock
  protocol: {
    protocolMeta: ProtocolMeta;
    stock: StockItem[];
    leftovers: Leftovers;
  };
  protocolMeta: ProtocolMeta;
  stock: StockItem[];
  travelPrep: TravelPrep;
  leftovers: LeftoverPlan[];
  safetyRisk: boolean;

  // Engagement & Coaching
  engagementViewPref: EngagementView;
  weeklySummary: WeeklySummary;
  monthlyReview: MonthlyReview;
  nudgeRules: NudgeRule[];
  nudgeDrafts: NudgeDraft[];
  scripts: Script[];

  // Alerts & Escalations
  alerts: AlertData[];
  alertLogs: CounselorActionLog[];
  subscriberAlertFilter: 'all' | 'today' | 'info' | 'warning' | 'critical';
  counselorAlertTab: 'all' | 'critical' | 'warning' | 'info';
  counselorAlertSort: 'priority' | 'oldest' | 'sla';

  // Knowledge Hub
  knowledgeItems: KnowledgeItem[];
  playlists: Playlist[];
  bookmarks: Bookmark[];
  completions: Completion[];
  knowledgeLangPref: Lang;
  knowledgeViewPref: 'simple' | 'detailed';

  // Actions
  updateActionStatus: (
    actionId: string,
    status: 'took' | 'skipped' | 'paused'
  ) => void;
  toggleExplanationMode: () => void;

  // Today's Guidance Actions
  logTaken: (itemId: string) => void;
  logSkipped: (itemId: string, reason?: string, note?: string) => void;
  pauseItem: (itemId: string, until?: string, note?: string) => void;
  recordChangeoverResponse: (response: 'good' | 'off') => void;
  backfillItem: (itemId: string, dateISO: string) => void;
  dismissBackfill: () => void;

  // Meals Actions
  logPlannedHad: (timeLabel: MealTimeLabel) => void;
  logUnplanned: (
    plate: PlateScore,
    tags: MealTag[],
    photoUrl?: string,
    voiceNoteUrl?: string
  ) => void;
  setHydration: (dateISO: string, completed: number) => void;
  incrementHydration: (dateISO?: string) => void;
  decrementHydration: (dateISO?: string) => void;
  recalcFAS: () => void;

  // Terrain Actions
  recalcHMS: () => void;
  recalcAxes: () => void;
  setSimpleDetailedPref: (scope: string, view: 'simple' | 'detailed') => void;

  // Protocol Actions
  addPack: (id: string, n?: number) => void;
  usePack: (id: string, n?: number) => void;
  scanAdjust: (id: string, delta: number) => void;
  recalcDaysRemaining: () => void;
  computeCoverage: () => { runwayDays: number };
  setTravelDays: (d: number) => void;
  markTravelPrepared: (v: boolean) => void;
  computeLeftovers: () => void;
  markLeftoverAction: (itemId: string) => void;
  handleLeftover: (itemId: string, action: 'carry' | 'retire' | 'swap') => void;
  acknowledgeChangeover: () => void;

  // Engagement Actions
  setEngagementView: (v: EngagementView) => void;
  approveWeekly: () => void;
  approveMonthly: () => void;
  approveNudge: (id: string) => void;
  editNudge: (id: string, data: { simple?: string; detailed?: string }) => void;
  sendNudge: (id: string) => void;
  dismissNudge: (id: string) => void;
  toggleNudgeRule: (key: NudgeTrigger, v: boolean) => void;

  // Alert Actions
  setSubAlertFilter: (f: 'all' | 'today' | 'info' | 'warning' | 'critical') => void;
  setCounselorAlertTab: (t: 'all' | 'critical' | 'warning' | 'info') => void;
  setCounselorAlertSort: (s: 'priority' | 'oldest' | 'sla') => void;
  acknowledgeAlert: (id: string) => void;
  resolveAlert: (id: string, note?: string) => void;
  escalateAlert: (id: string, note?: string) => void;
  activateSimplifiedPlan: (id: string, note?: string) => void;
  scheduleFollowup: (id: string, dateISO: string, note?: string) => void;
  sendAlertMessage: (id: string, note: string) => void;
  reassignAlert: (id: string, counselorId: string) => void;
  groupDuplicates: () => void;
  autoPrioritize: () => AlertData[];

  // Knowledge Actions
  setKnowledgeLang: (l: Lang) => void;
  setKnowledgeView: (v: 'simple' | 'detailed') => void;
  toggleBookmark: (itemId: string) => void;
  markComplete: (itemId: string) => void;
  createPlaylist: (p: Omit<Playlist, 'id' | 'publishedAtISO'>) => void;
  updatePlaylist: (id: string, patch: Partial<Playlist>) => void;
  publishPlaylist: (id: string) => void;
  assignPlaylist: (id: string, subscriberIds: string[]) => void;
}

export const useSubscriberStore = create<SubscriberStore>((set, get) => ({
  subscriber: mockSubscriber,
  hms: mockHMS,
  todayPlan: mockTodayPlan,
  badges: mockBadges,
  explanationMode: 'simple',
  mode: mockMode,
  dayPlan: mockDayPlan,
  backfill: mockBackfill,
  syncPending: false,

  // Meals state
  plannedMeals: mockPlannedMeals,
  mealLogs: mockMealLogs,
  hydration: mockHydration,
  macroInsights: mockMacroInsights,
  microInsights: mockMicroInsights,
  fas: mockFAS,

  // Terrain state
  hmsTerrain: mockHMSTerrain,
  axes: mockAxes,
  terrainInsights: mockTerrainInsights,
  redFlag: mockRedFlag,
  simpleDetailedPrefs: {},

  // Protocol state
  protocol: {
    protocolMeta: mockProtocolMeta,
    stock: mockStockItems,
    leftovers: mockLeftoversData,
  },
  protocolMeta: mockProtocolMeta,
  stock: mockStockItems,
  travelPrep: mockTravelPrep,
  leftovers: mockLeftovers,
  safetyRisk: false,

  // Engagement state
  engagementViewPref: 'simple',
  weeklySummary: mockWeeklySummary,
  monthlyReview: mockMonthlyReview,
  nudgeRules: mockNudgeRules,
  nudgeDrafts: mockNudgeDrafts,
  scripts: mockScripts,

  // Alerts state
  alerts: mockAlerts,
  alertLogs: mockAlertLogs,
  subscriberAlertFilter: 'all',
  counselorAlertTab: 'all',
  counselorAlertSort: 'priority',

  // Knowledge state
  knowledgeItems: mockKnowledgeItems,
  playlists: mockPlaylists,
  bookmarks: mockBookmarks,
  completions: mockCompletions,
  knowledgeLangPref: 'en',
  knowledgeViewPref: 'simple',

  updateActionStatus: (actionId, status) =>
    set((state) => ({
      todayPlan: state.todayPlan.map((action) =>
        action.id === actionId ? { ...action, status } : action
      ),
    })),

  toggleExplanationMode: () =>
    set((state) => ({
      explanationMode: state.explanationMode === 'simple' ? 'detailed' : 'simple',
    })),

  // Today's Guidance Actions
  logTaken: (itemId) =>
    set((state) => ({
      dayPlan: {
        ...state.dayPlan,
        items: {
          ...state.dayPlan.items,
          [itemId]: {
            ...state.dayPlan.items[itemId],
            status: 'taken',
            takenAt: new Date().toISOString(),
          },
        },
      },
      syncPending: true,
    })),

  logSkipped: (itemId, reason, note) =>
    set((state) => ({
      dayPlan: {
        ...state.dayPlan,
        items: {
          ...state.dayPlan.items,
          [itemId]: {
            ...state.dayPlan.items[itemId],
            status: 'skipped',
            skipReason: reason,
            skipNote: note,
          },
        },
      },
      syncPending: true,
    })),

  pauseItem: (itemId, until, note) =>
    set((state) => ({
      dayPlan: {
        ...state.dayPlan,
        items: {
          ...state.dayPlan.items,
          [itemId]: {
            ...state.dayPlan.items[itemId],
            status: 'paused',
            pausedUntil: until || null,
            pauseNote: note,
          },
        },
      },
      syncPending: true,
    })),

  recordChangeoverResponse: (response) =>
    set((state) => ({
      dayPlan: {
        ...state.dayPlan,
        guardrails: {
          ...state.dayPlan.guardrails,
          changeoverResponse: response,
        },
      },
    })),

  backfillItem: (itemId) =>
    set((state) => {
      // In a real app, this would backfill the item for the specified date
      // For mock purposes, we'll just mark it as taken
      return {
        dayPlan: {
          ...state.dayPlan,
          items: {
            ...state.dayPlan.items,
            [itemId]: {
              ...state.dayPlan.items[itemId],
              status: 'taken',
            },
          },
        },
      };
    }),

  dismissBackfill: () =>
    set({
      backfill: {
        hasBackfill: false,
        days: [],
      },
    }),

  // Meals Actions
  logPlannedHad: (timeLabel) =>
    set((state) => {
      const planned = state.plannedMeals.find((p) => p.timeLabel === timeLabel);
      if (!planned) return state;

      const newLog: MealLog = {
        id: `meal-${Date.now()}`,
        dateISO: new Date().toISOString().split('T')[0],
        timeLabel,
        planned: true,
        title: planned.title,
        plate: 'balanced',
        tags: ['home'],
      };

      const updatedLogs = [...state.mealLogs, newLog];
      const updatedPlanned = state.plannedMeals.filter((p) => p.timeLabel !== timeLabel);

      // Recalc FAS
      const newFAS = calculateFAS(updatedLogs, state.hydration, state.mode, state.fas.score);

      return {
        mealLogs: updatedLogs,
        plannedMeals: updatedPlanned,
        fas: newFAS,
        badges: {
          ...state.badges,
          mealsFAS: newFAS.score,
        },
      };
    }),

  logUnplanned: (plate, tags, photoUrl, voiceNoteUrl) =>
    set((state) => {
      const newLog: MealLog = {
        id: `meal-${Date.now()}`,
        dateISO: new Date().toISOString().split('T')[0],
        timeLabel: 'snack', // Default to snack for unplanned
        planned: false,
        plate,
        tags,
        photoUrl,
        voiceNoteUrl,
      };

      const updatedLogs = [...state.mealLogs, newLog];

      // Recalc FAS
      const newFAS = calculateFAS(updatedLogs, state.hydration, state.mode, state.fas.score);

      return {
        mealLogs: updatedLogs,
        fas: newFAS,
        badges: {
          ...state.badges,
          mealsFAS: newFAS.score,
        },
      };
    }),

  incrementHydration: (dateISO) => {
    const targetDate = dateISO ?? new Date().toISOString().split('T')[0];
    const state = get();
    const existing = state.hydration[targetDate];
    const goal = existing?.goal ?? 8;
    const nextCompleted = Math.min((existing?.completed ?? 0) + 1, goal + 4);

    if (nextCompleted === (existing?.completed ?? 0)) {
      return;
    }

    set(() => {
      const updatedHydration = {
        ...state.hydration,
        [targetDate]: {
          dateISO: targetDate,
          goal,
          completed: nextCompleted,
        },
      };

      const newFAS = calculateFAS(state.mealLogs, updatedHydration, state.mode, state.fas.score);

      return {
        hydration: updatedHydration,
        fas: newFAS,
        badges: {
          ...state.badges,
          mealsFAS: newFAS.score,
        },
      };
    });
  },

  decrementHydration: (dateISO) => {
    const targetDate = dateISO ?? new Date().toISOString().split('T')[0];
    const state = get();
    const existing = state.hydration[targetDate];
    const goal = existing?.goal ?? 8;
    const nextCompleted = Math.max((existing?.completed ?? 0) - 1, 0);

    if (nextCompleted === (existing?.completed ?? 0)) {
      return;
    }

    set(() => {
      const updatedHydration = {
        ...state.hydration,
        [targetDate]: {
          dateISO: targetDate,
          goal,
          completed: nextCompleted,
        },
      };

      const newFAS = calculateFAS(state.mealLogs, updatedHydration, state.mode, state.fas.score);

      return {
        hydration: updatedHydration,
        fas: newFAS,
        badges: {
          ...state.badges,
          mealsFAS: newFAS.score,
        },
      };
    });
  },

  setHydration: (dateISO, completed) =>
    set((state) => {
      const updatedHydration = {
        ...state.hydration,
        [dateISO]: {
          dateISO,
          goal: state.hydration[dateISO]?.goal || 8,
          completed,
        },
      };

      // Recalc FAS
      const newFAS = calculateFAS(state.mealLogs, updatedHydration, state.mode, state.fas.score);

      return {
        hydration: updatedHydration,
        fas: newFAS,
        badges: {
          ...state.badges,
          mealsFAS: newFAS.score,
        },
      };
    }),

  recalcFAS: () =>
    set((state) => {
      const newFAS = calculateFAS(state.mealLogs, state.hydration, state.mode, state.fas.score);
      return {
        fas: newFAS,
        badges: {
          ...state.badges,
          mealsFAS: newFAS.score,
        },
      };
    }),

  // Terrain Actions
  recalcHMS: () =>
    set((state) => {
      const factors = state.hmsTerrain.factors;
      const newHMSTerrain = calculateHMS(factors, state.hmsTerrain.score);

      return {
        hmsTerrain: newHMSTerrain,
        hms: {
          ...state.hms,
          score: newHMSTerrain.score,
          trend: newHMSTerrain.trend,
          focusLine: newHMSTerrain.focusLine,
        },
        badges: {
          ...state.badges,
          hmsScore: newHMSTerrain.score,
        },
      };
    }),

  recalcAxes: () =>
    set((state) => {
      const newAxes = calculateAxes(state.hmsTerrain.score, state.axes);
      const newInsights = generateWeeklyInsights(newAxes);

      return {
        axes: newAxes,
        terrainInsights: newInsights,
      };
    }),

  setSimpleDetailedPref: (scope, view) =>
    set((state) => ({
      simpleDetailedPrefs: {
        ...state.simpleDetailedPrefs,
        [scope]: view,
      },
    })),

  // Protocol Actions
  addPack: (id, n = 1) =>
    set((state) => {
      const updatedStock = state.stock.map((item) =>
        item.id === id
          ? {
              ...item,
              qtyOnHand: item.qtyOnHand + n,
              daysRemaining: Math.floor((item.qtyOnHand + n) / item.dosePerDay),
            }
          : item
      );
      return { stock: updatedStock };
    }),

  usePack: (id, n = 1) =>
    set((state) => {
      const updatedStock = state.stock.map((item) =>
        item.id === id
          ? {
              ...item,
              qtyOnHand: Math.max(0, item.qtyOnHand - n),
              daysRemaining: Math.floor(Math.max(0, item.qtyOnHand - n) / item.dosePerDay),
            }
          : item
      );
      return { stock: updatedStock };
    }),

  scanAdjust: (id, delta) =>
    set((state) => {
      const updatedStock = state.stock.map((item) =>
        item.id === id
          ? {
              ...item,
              qtyOnHand: Math.max(0, item.qtyOnHand + delta),
              daysRemaining: Math.floor(Math.max(0, item.qtyOnHand + delta) / item.dosePerDay),
            }
          : item
      );
      return { stock: updatedStock };
    }),

  recalcDaysRemaining: () =>
    set((state) => {
      const updatedStock = state.stock.map((item) => ({
        ...item,
        daysRemaining: Math.floor(item.qtyOnHand / item.dosePerDay),
      }));
      return { stock: updatedStock };
    }),

  computeCoverage: () => {
    const state = get();
    const runwayDays = Math.min(...state.stock.map((item) => item.daysRemaining));
    const safetyRisk = runwayDays < state.protocolMeta.nextChangeoverETA + 3;
    set({ safetyRisk });
    return { runwayDays };
  },

  setTravelDays: (d) =>
    set((state) => ({
      travelPrep: {
        ...state.travelPrep,
        tripDays: d,
        totalNeeded: d * state.travelPrep.dailyPacksNeeded,
      },
    })),

  markTravelPrepared: (v) =>
    set((state) => ({
      travelPrep: {
        ...state.travelPrep,
        prepared: v,
      },
    })),

  computeLeftovers: () =>
    set((state) => {
      // Mock logic: generate leftover plans based on stock
      const leftoverPlans = state.stock
        .filter(() => state.protocolMeta.changeoverPrepared)
        .map((item) => {
          if (item.id === 'stock-1') {
            return {
              itemId: item.id,
              action: 'carry' as const,
              note: `Finish remaining ${item.qtyOnHand} packs before starting replacement.`,
              acknowledged: false,
            } as LeftoverPlan;
          }
          if (item.id === 'stock-3' && !item.opened) {
            return {
              itemId: item.id,
              action: 'retire' as const,
              note: 'Stop now. Return unopened pack(s).',
              acknowledged: false,
            } as LeftoverPlan;
          }
          return null;
        })
        .filter((plan): plan is LeftoverPlan => plan !== null);

      return { leftovers: leftoverPlans };
    }),

  markLeftoverAction: (itemId) =>
    set((state) => ({
      leftovers: state.leftovers.map((plan) =>
        plan.itemId === itemId ? { ...plan, acknowledged: true } : plan
      ),
    })),

  handleLeftover: (itemId, action) =>
    set((state) => {
      const leftoverItem = state.protocol.leftovers.items.find(item => item.id === itemId);
      if (!leftoverItem) return state;

      const updatedStock = [...state.protocol.stock];

      if (action === 'carry') {
        // Add to current stock
        const existingStock = updatedStock.find(s => s.name === leftoverItem.name);
        if (existingStock) {
          existingStock.qtyOnHand += leftoverItem.quantity;
          existingStock.daysRemaining = Math.floor(existingStock.qtyOnHand / existingStock.dosePerDay);
        } else {
          // Create new stock item from leftover
          updatedStock.push({
            id: leftoverItem.id,
            name: leftoverItem.name,
            form: 'pack',
            dosePerDay: 1,
            qtyOnHand: leftoverItem.quantity,
            daysRemaining: Math.floor(leftoverItem.quantity * 0.5),
            lot: 'LEFTOVER',
            expiryISO: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
            axisTags: [],
            instructions: leftoverItem.frequency,
            knowledge: {
              simple: 'Carried forward from previous protocol',
              detailed: 'Carried forward from previous protocol',
            },
            opened: true,
          });
        }
      }
      // For 'retire' and 'swap', just mark the action
      // Swap would be handled by counselor

      return {
        protocol: {
          ...state.protocol,
          stock: updatedStock,
          leftovers: {
            ...state.protocol.leftovers,
            items: state.protocol.leftovers.items.map(item =>
              item.id === itemId ? { ...item, action } : item
            ),
          },
        },
        stock: updatedStock, // Also update the old stock property for backward compatibility
      };
    }),

  acknowledgeChangeover: () =>
    set((state) => ({
      protocol: {
        ...state.protocol,
        leftovers: {
          hasLeftovers: false,
          items: [],
          changeoverDate: null,
        },
      },
      badges: {
        ...state.badges,
        leftoversCount: 0,
      },
    })),

  // Engagement Actions
  setEngagementView: (v) =>
    set({
      engagementViewPref: v,
    }),

  approveWeekly: () =>
    set((state) => ({
      weeklySummary: {
        ...state.weeklySummary,
        draftBySystem: false,
        approvedAtISO: new Date().toISOString(),
      },
    })),

  approveMonthly: () =>
    set((state) => ({
      monthlyReview: {
        ...state.monthlyReview,
        draftBySystem: false,
        approvedAtISO: new Date().toISOString(),
      },
    })),

  approveNudge: (id) =>
    set((state) => ({
      nudgeDrafts: state.nudgeDrafts.map((draft) =>
        draft.id === id ? { ...draft, status: 'approved' as const } : draft
      ),
    })),

  editNudge: (id, data) =>
    set((state) => ({
      nudgeDrafts: state.nudgeDrafts.map((draft) =>
        draft.id === id
          ? {
              ...draft,
              messageSimple: data.simple ?? draft.messageSimple,
              messageDetailed: data.detailed ?? draft.messageDetailed,
            }
          : draft
      ),
    })),

  sendNudge: (id) =>
    set((state) => ({
      nudgeDrafts: state.nudgeDrafts.map((draft) =>
        draft.id === id
          ? {
              ...draft,
              status: 'sent' as const,
              sentAtISO: new Date().toISOString(),
            }
          : draft
      ),
    })),

  dismissNudge: (id) =>
    set((state) => ({
      nudgeDrafts: state.nudgeDrafts.map((draft) =>
        draft.id === id ? { ...draft, status: 'dismissed' as const } : draft
      ),
    })),

  toggleNudgeRule: (key, v) =>
    set((state) => ({
      nudgeRules: state.nudgeRules.map((rule) =>
        rule.key === key ? { ...rule, enabled: v } : rule
      ),
    })),

  // Alert Actions
  setSubAlertFilter: (f) =>
    set({
      subscriberAlertFilter: f,
    }),

  setCounselorAlertTab: (t) =>
    set({
      counselorAlertTab: t,
    }),

  setCounselorAlertSort: (s) =>
    set({
      counselorAlertSort: s,
    }),

  acknowledgeAlert: (id) =>
    set((state) => {
      const log: CounselorActionLog = {
        id: `log-${Date.now()}`,
        alertId: id,
        actor: 'counselor',
        action: 'acknowledge',
        timestampISO: new Date().toISOString(),
      };

      return {
        alerts: state.alerts.map((alert) =>
          alert.id === id
            ? { ...alert, status: 'acknowledged', lastUpdatedISO: new Date().toISOString() }
            : alert
        ),
        alertLogs: [...state.alertLogs, log],
      };
    }),

  resolveAlert: (id, note) =>
    set((state) => {
      const log: CounselorActionLog = {
        id: `log-${Date.now()}`,
        alertId: id,
        actor: 'counselor',
        action: 'resolved',
        note,
        timestampISO: new Date().toISOString(),
      };

      return {
        alerts: state.alerts.map((alert) =>
          alert.id === id
            ? { ...alert, status: 'resolved', lastUpdatedISO: new Date().toISOString() }
            : alert
        ),
        alertLogs: [...state.alertLogs, log],
      };
    }),

  escalateAlert: (id, note) =>
    set((state) => {
      const log: CounselorActionLog = {
        id: `log-${Date.now()}`,
        alertId: id,
        actor: 'counselor',
        action: 'escalated',
        note,
        timestampISO: new Date().toISOString(),
      };

      return {
        alerts: state.alerts.map((alert) =>
          alert.id === id
            ? { ...alert, status: 'escalated', lastUpdatedISO: new Date().toISOString() }
            : alert
        ),
        alertLogs: [...state.alertLogs, log],
      };
    }),

  activateSimplifiedPlan: (id, note) =>
    set((state) => {
      const log: CounselorActionLog = {
        id: `log-${Date.now()}`,
        alertId: id,
        actor: 'counselor',
        action: 'simplified_plan_on',
        note,
        timestampISO: new Date().toISOString(),
      };

      return {
        alertLogs: [...state.alertLogs, log],
      };
    }),

  scheduleFollowup: (id, dateISO, note) =>
    set((state) => {
      const log: CounselorActionLog = {
        id: `log-${Date.now()}`,
        alertId: id,
        actor: 'counselor',
        action: 'scheduled_followup',
        note: note || `Follow-up scheduled for ${dateISO}`,
        timestampISO: new Date().toISOString(),
      };

      return {
        alertLogs: [...state.alertLogs, log],
      };
    }),

  sendAlertMessage: (id, note) =>
    set((state) => {
      const log: CounselorActionLog = {
        id: `log-${Date.now()}`,
        alertId: id,
        actor: 'counselor',
        action: 'message_sent',
        note,
        timestampISO: new Date().toISOString(),
      };

      return {
        alertLogs: [...state.alertLogs, log],
      };
    }),

  reassignAlert: (id, counselorId) =>
    set((state) => {
      const log: CounselorActionLog = {
        id: `log-${Date.now()}`,
        alertId: id,
        actor: 'counselor',
        action: 'reassigned',
        note: `Reassigned to counselor ${counselorId}`,
        timestampISO: new Date().toISOString(),
      };

      return {
        alertLogs: [...state.alertLogs, log],
      };
    }),

  groupDuplicates: () =>
    set((state) => {
      // Group missed-dose alerts by subscriber
      const grouped = state.alerts.map((alert) => {
        if (alert.type === 'missed_dose') {
          return {
            ...alert,
            groupKey: `missed_dose:${alert.subscriberId}:${new Date().getFullYear()}-W${Math.floor(Date.now() / (7 * 24 * 60 * 60 * 1000))}`,
          };
        }
        return alert;
      });

      return { alerts: grouped };
    }),

  autoPrioritize: () => {
    const state = get();
    const severityOrder = { critical: 0, warning: 1, info: 2 };

    const sorted = [...state.alerts].sort((a, b) => {
      // First by severity
      if (severityOrder[a.severity] !== severityOrder[b.severity]) {
        return severityOrder[a.severity] - severityOrder[b.severity];
      }

      // Then by SLA (closest deadline first)
      if (a.dueAtISO && b.dueAtISO) {
        return new Date(a.dueAtISO).getTime() - new Date(b.dueAtISO).getTime();
      }
      if (a.dueAtISO) return -1;
      if (b.dueAtISO) return 1;

      // Finally by triggered time (oldest first)
      return new Date(a.triggeredAtISO).getTime() - new Date(b.triggeredAtISO).getTime();
    });

    return sorted;
  },

  // Knowledge Actions
  setKnowledgeLang: (l) =>
    set({
      knowledgeLangPref: l,
    }),

  setKnowledgeView: (v) =>
    set({
      knowledgeViewPref: v,
    }),

  toggleBookmark: (itemId) =>
    set((state) => {
      const existing = state.bookmarks.find((b) => b.itemId === itemId);
      if (existing) {
        return {
          bookmarks: state.bookmarks.filter((b) => b.itemId !== itemId),
        };
      }
      return {
        bookmarks: [
          ...state.bookmarks,
          {
            itemId,
            addedAtISO: new Date().toISOString(),
          },
        ],
      };
    }),

  markComplete: (itemId) =>
    set((state) => {
      const existing = state.completions.find((c) => c.itemId === itemId);
      if (existing) return state;

      return {
        completions: [
          ...state.completions,
          {
            itemId,
            completedAtISO: new Date().toISOString(),
          },
        ],
      };
    }),

  createPlaylist: (p) =>
    set((state) => {
      const newPlaylist: Playlist = {
        ...p,
        id: `pl-${Date.now()}`,
        publishedAtISO: undefined,
      };
      return {
        playlists: [...state.playlists, newPlaylist],
      };
    }),

  updatePlaylist: (id, patch) =>
    set((state) => ({
      playlists: state.playlists.map((pl) => (pl.id === id ? { ...pl, ...patch } : pl)),
    })),

  publishPlaylist: (id) =>
    set((state) => ({
      playlists: state.playlists.map((pl) =>
        pl.id === id ? { ...pl, publishedAtISO: new Date().toISOString() } : pl
      ),
    })),

  assignPlaylist: (id, subscriberIds) =>
    set((state) => ({
      playlists: state.playlists.map((pl) => (pl.id === id ? { ...pl, assignedTo: subscriberIds } : pl)),
    })),
}));
