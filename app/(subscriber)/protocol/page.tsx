'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertBanner } from '@/components/alerts/AlertBanner';
import { ProtocolHeader } from '@/components/protocol/ProtocolHeader';
import { CoverageCard } from '@/components/protocol/CoverageCard';
import { NutrientItemCard } from '@/components/protocol/NutrientItemCard';
import { TravelPrepCard } from '@/components/protocol/TravelPrepCard';
import { useSubscriberStore } from '@/lib/store';

export default function ProtocolPage() {
  const { stock, protocolMeta, leftovers, alerts } = useSubscriberStore();

  // Get relevant alerts for Protocol page
  const subscriberId = 'sub-001';
  const protocolAlerts = alerts.filter(
    (a) =>
      a.subscriberId === subscriberId &&
      a.type === 'stock_risk' &&
      a.status !== 'resolved'
  );

  return (
    <>
      <ProtocolHeader />

      {/* Inline Alert Banners */}
      {protocolAlerts.length > 0 && (
        <div className="space-y-3 mb-6">
          {protocolAlerts.map((alert) => (
            <AlertBanner
              key={alert.id}
              severity={alert.severity}
              title={alert.title}
              message={alert.message}
              cta={{
                label: 'Review stock',
                onClick: () => {
                  // Scroll to stock items
                  window.scrollTo({ top: 300, behavior: 'smooth' });
                },
              }}
            />
          ))}
        </div>
      )}

      <CoverageCard />

      <div className="mb-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Your Items</h2>
        {stock.map((item) => (
          <NutrientItemCard key={item.id} item={item} />
        ))}
      </div>

      <TravelPrepCard />

      {protocolMeta.changeoverPrepared && leftovers.length > 0 && (
        <Card className="p-6 mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-3">
            Leftover Items
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            Some items will change with your new protocol.
          </p>
          <Link href="/leftovers">
            <Button className="w-full">Open Leftover Manager</Button>
          </Link>
        </Card>
      )}
    </>
  );
}
