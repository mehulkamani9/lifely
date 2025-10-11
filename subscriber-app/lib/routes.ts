/**
 * Centralized route definitions for the Lifely ReGenflō app
 * Use these constants instead of hard-coded strings
 */

// Subscriber Routes
export const ROUTES = {
  // Main Navigation
  DASHBOARD: '/',
  MESSAGES: '/messages',
  PROGRESS: '/progress',
  MORE: '/more',

  // Dashboard Related
  HOME: '/', // Alias for DASHBOARD (to be migrated)
  TODAY: '/more/day-view', // Migrated to More menu

  // Progress Related
  TERRAIN: '/terrain',
  TRENDS: '/progress/trends',

  // Meals
  MEALS: '/meals',
  MEALS_HISTORY: '/meals/history',
  MEALS_PRESETS: '/meals/presets',

  // Protocol
  PROTOCOL: '/protocol',
  PROTOCOL_STOCK: '/protocol/stock',
  PROTOCOL_DELIVERY: '/protocol/delivery',
  LEFTOVERS: '/leftovers',

  // Engagement
  ENGAGEMENT_WEEKLY: '/engagement/weekly',
  ENGAGEMENT_MONTHLY: '/engagement/monthly',

  // Alerts
  ALERTS: '/alerts',
  ALERTS_DETAIL: (id: string) => `/alerts/${id}`,

  // Knowledge
  KNOWLEDGE: '/knowledge',
  KNOWLEDGE_PLAYLIST: (id: string) => `/knowledge/playlist/${id}`,
  KNOWLEDGE_ITEM: (id: string) => `/knowledge/item/${id}`,

  // More Menu Sections
  MORE_DAY_VIEW: '/more/day-view',
  MORE_BACKFILL: '/more/backfill',
  MORE_SYMPTOMS: '/more/symptoms',
  MORE_LABS: '/more/labs',
  MORE_LABS_UPLOAD: '/more/labs/upload',
  MORE_LABS_SCHEDULE: '/more/labs/schedule',
  MORE_LABS_TRENDS: '/more/labs/trends',
  MORE_TRENDS: '/more/trends',
  MORE_TRENDS_WEEKLY: '/more/trends/weekly',
  MORE_TRENDS_MONTHLY: '/more/trends/monthly',
  MORE_TRENDS_SCORES: '/more/trends/scores',
  MORE_SETTINGS: '/more/settings',
  MORE_SETTINGS_MODES: '/more/settings/modes',
  MORE_SETTINGS_ACCOUNT: '/more/settings/account',
  MORE_SUPPORT_FAQ: '/more/support/faq',
} as const;

// Type for route keys
export type RouteKey = keyof typeof ROUTES;

// Helper to check if current path matches route
export const isActiveRoute = (pathname: string, route: string): boolean => {
  if (route === '/') {
    return pathname === '/';
  }
  return pathname.startsWith(route);
};
