'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { useDeliveryStore } from '@/lib/stores';
import { DeliveryTimeline } from '@/components/delivery/DeliveryTimeline';
import { DeliveryConfirmDialog } from '@/components/delivery/DeliveryConfirmDialog';
import { notFound } from 'next/navigation';

export default function DeliveryDetailPage({ params }: { params: { id: string } }) {
  const { shipments } = useDeliveryStore();
  const shipment = shipments.find(s => s.id === params.id);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  if (!shipment) {
    notFound();
  }

  const isDelivered = shipment.status === 'delivered';

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <header className="flex items-center gap-3">
        <Link href={ROUTES.PROTOCOL_DELIVERY}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">{shipment.id}</h1>
          <p className="text-sm text-muted-foreground">Shipment Details</p>
        </div>
      </header>

      {/* Timeline */}
      <div className="bg-card rounded-xl p-4 border border-border">
        <DeliveryTimeline shipment={shipment} />
      </div>

      {/* Shipment Info */}
      <div className="bg-card rounded-xl p-4 border border-border">
        <h3 className="font-semibold mb-3">Shipment Information</h3>

        <div className="space-y-3">
          <InfoRow label="Order Date" value={new Date(shipment.orderDate).toLocaleDateString()} />
          <InfoRow label="Status" value={shipment.status.replace('_', ' ').toUpperCase()} />
          {shipment.trackingNumber && (
            <InfoRow label="Tracking Number" value={shipment.trackingNumber} />
          )}
          {shipment.carrier && (
            <InfoRow label="Carrier" value={shipment.carrier} />
          )}
          <InfoRow
            label="Estimated Delivery"
            value={new Date(shipment.estimatedDelivery).toLocaleDateString()}
          />
          {shipment.actualDelivery && (
            <InfoRow
              label="Actual Delivery"
              value={new Date(shipment.actualDelivery).toLocaleDateString()}
            />
          )}
        </div>
      </div>

      {/* Items */}
      <div className="bg-card rounded-xl p-4 border border-border">
        <h3 className="font-semibold mb-3">Items in Package</h3>
        <div className="space-y-2">
          {shipment.items.map((item, index) => (
            <div key={index} className="flex justify-between text-sm">
              <span>{item.productName}</span>
              <span className="text-muted-foreground">{item.quantity} packs</span>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        {shipment.trackingUrl && !isDelivered && (
          <Link href={shipment.trackingUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" className="w-full">
              <ExternalLink className="w-4 h-4 mr-2" />
              Track on {shipment.carrier || 'Carrier'} Website
            </Button>
          </Link>
        )}

        {!isDelivered && shipment.status === 'out_for_delivery' && (
          <Button
            onClick={() => setShowConfirmDialog(true)}
            className="w-full"
          >
            Mark as Delivered
          </Button>
        )}
      </div>

      {/* Confirmation Dialog */}
      <DeliveryConfirmDialog
        shipment={shipment}
        isOpen={showConfirmDialog}
        onClose={() => setShowConfirmDialog(false)}
      />
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
