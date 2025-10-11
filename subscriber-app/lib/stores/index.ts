// Export individual stores
export { useSubscriberStore } from './subscriber';
export { useMealsStore } from './meals';
export { useTerrainStore } from './terrain';
export { useProtocolStore } from './protocol';
export { useAlertsStore } from './alerts';
export { useDayPlanStore } from './dayplan';
export { useEngagementStore } from './engagement';
export { useKnowledgeStore } from './knowledge';
export { useDeliveryStore } from './delivery';
export { useLabsStore } from './labs';
export { useAnalyticsStore } from './analytics';

// Export types
export type { Shipment, ShipmentItem } from './delivery';
export type { LabResult, LabMarker, TestSchedule } from './labs';
export type { WeeklyData, MonthlyData, TrendInsight } from './analytics';

// For backwards compatibility during migration,
// we can create a combined hook if needed
// This allows gradual migration of components
