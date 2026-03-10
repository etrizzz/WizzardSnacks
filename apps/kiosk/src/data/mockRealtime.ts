export interface RealtimeAnalytics {
  revenueCents: number;
  pendingOrders: number;
  criticalStockCount: number;
  customsAlertsCount: number;
  marginRate: number;
}

const base: RealtimeAnalytics = {
  revenueCents: 128_450_00,
  pendingOrders: 24,
  criticalStockCount: 7,
  customsAlertsCount: 2,
  marginRate: 0.34,
};

export function getMockRealtimeAnalytics(seed = Date.now()): RealtimeAnalytics {
  const wobble = Math.abs(Math.sin(seed / 5000));

  return {
    revenueCents: base.revenueCents + Math.round(wobble * 5_000_0),
    pendingOrders: base.pendingOrders + Math.round(wobble * 4),
    criticalStockCount: Math.max(0, base.criticalStockCount - Math.round(wobble * 2)),
    customsAlertsCount: base.customsAlertsCount + (wobble > 0.7 ? 1 : 0),
    marginRate: Math.min(0.5, base.marginRate + wobble * 0.03),
  };
}
