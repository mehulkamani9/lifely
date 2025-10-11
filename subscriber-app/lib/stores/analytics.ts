import { create } from 'zustand';

export interface WeeklyData {
  weekStart: string; // ISO date (Monday)
  weekEnd: string; // ISO date (Sunday)
  adherence: number; // percentage
  hms: number;
  fas: number;
  mealsLogged: number;
  totalMeals: number;
  itemsCompleted: number;
  totalItems: number;
  hydrationAvg: number;
}

export interface MonthlyData {
  month: string; // YYYY-MM
  monthName: string; // e.g., "September 2024"
  adherence: number;
  hmsAvg: number;
  fasAvg: number;
  weeksInProtocol: number;
  totalItemsCompleted: number;
  totalMealsLogged: number;
}

export interface TrendInsight {
  id: string;
  type: 'positive' | 'neutral' | 'concern';
  category: 'adherence' | 'hms' | 'fas' | 'meals' | 'protocol';
  message: string;
  dataPoints?: number[];
  recommendation?: string;
}

interface AnalyticsState {
  weeklyData: WeeklyData[];
  monthlyData: MonthlyData[];
  insights: TrendInsight[];

  // Actions
  generateWeeklyData: () => void;
  generateMonthlyData: () => void;
  generateInsights: () => void;
  getWeekRange: (weeksBack: number) => WeeklyData[];
  getMonthRange: (monthsBack: number) => MonthlyData[];
}

export const useAnalyticsStore = create<AnalyticsState>((set, get) => ({
  // Mock data - would be calculated from actual data
  weeklyData: [
    {
      weekStart: '2024-09-30',
      weekEnd: '2024-10-06',
      adherence: 85,
      hms: 74,
      fas: 68,
      mealsLogged: 19,
      totalMeals: 21,
      itemsCompleted: 89,
      totalItems: 105,
      hydrationAvg: 6.5,
    },
    {
      weekStart: '2024-09-23',
      weekEnd: '2024-09-29',
      adherence: 82,
      hms: 72,
      fas: 66,
      mealsLogged: 18,
      totalMeals: 21,
      itemsCompleted: 86,
      totalItems: 105,
      hydrationAvg: 6.2,
    },
    {
      weekStart: '2024-09-16',
      weekEnd: '2024-09-22',
      adherence: 78,
      hms: 70,
      fas: 64,
      mealsLogged: 17,
      totalMeals: 21,
      itemsCompleted: 82,
      totalItems: 105,
      hydrationAvg: 6.0,
    },
    {
      weekStart: '2024-09-09',
      weekEnd: '2024-09-15',
      adherence: 75,
      hms: 68,
      fas: 62,
      mealsLogged: 16,
      totalMeals: 21,
      itemsCompleted: 79,
      totalItems: 105,
      hydrationAvg: 5.8,
    },
  ],

  monthlyData: [
    {
      month: '2024-09',
      monthName: 'September 2024',
      adherence: 80,
      hmsAvg: 71,
      fasAvg: 65,
      weeksInProtocol: 4,
      totalItemsCompleted: 336,
      totalMealsLogged: 70,
    },
    {
      month: '2024-08',
      monthName: 'August 2024',
      adherence: 76,
      hmsAvg: 67,
      fasAvg: 62,
      weeksInProtocol: 4,
      totalItemsCompleted: 318,
      totalMealsLogged: 65,
    },
  ],

  insights: [
    {
      id: 'insight-1',
      type: 'positive',
      category: 'adherence',
      message: 'Adherence improved by 10% over the last 4 weeks',
      dataPoints: [75, 78, 82, 85],
      recommendation: 'Great progress! Keep up the consistency.',
    },
    {
      id: 'insight-2',
      type: 'positive',
      category: 'hms',
      message: 'HMS score trending upward steadily',
      dataPoints: [68, 70, 72, 74],
    },
    {
      id: 'insight-3',
      type: 'neutral',
      category: 'meals',
      message: 'Meal logging slightly below target',
      dataPoints: [16, 17, 18, 19],
      recommendation: 'Aim for 21 meals logged per week for better insights.',
    },
  ],

  // Actions
  generateWeeklyData: () => {
    // Would calculate from actual dayPlan, meals, etc.
    console.log('Generating weekly data');
  },

  generateMonthlyData: () => {
    // Would aggregate weekly data
    console.log('Generating monthly data');
  },

  generateInsights: () => {
    // Would analyze trends and generate insights
    console.log('Generating insights');
  },

  getWeekRange: (weeksBack) => {
    const { weeklyData } = get();
    return weeklyData.slice(0, weeksBack);
  },

  getMonthRange: (monthsBack) => {
    const { monthlyData } = get();
    return monthlyData.slice(0, monthsBack);
  },
}));
