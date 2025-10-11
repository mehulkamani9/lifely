'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Package, Truck, CheckCircle, Clock, ExternalLink, MapPin } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { useDeliveryStore, type Shipment } from '@/lib/stores';
import { DeliveryConfirmDialog } from '@/components/delivery/DeliveryConfirmDialog';
import { cn } from '@/lib/utils';

export default function DeliveryPage() {
  const { shipments } = useDeliveryStore();
  const [confirmingShipment, setConfirmingShipment] = useState<Shipment | null>(null);

  const activeShipments = shipments.filter(s =>
    s.status !== 'delivered' && s.status !== 'failed'
  );
  const pastShipments = shipments.filter(s =>
    s.status === 'delivered' || s.status === 'failed'
  );

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <header className="flex items-center gap-3">
        <Link href={ROUTES.PROTOCOL}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Delivery Tracking</h1>
          <p className="text-sm text-muted-foreground">
            Track incoming shipments
          </p>
        </div>
      </header>

      {/* Active Shipments */}
      {activeShipments.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold">Active Shipments</h3>

          {activeShipments.map((shipment) => (
            <ShipmentCard
              key={shipment.id}
              shipment={shipment}
              onConfirmDelivery={() => setConfirmingShipment(shipment)}
            />
          ))}
        </div>
      )}

      {activeShipments.length === 0 && (
        <div className="p-8 bg-muted rounded-xl text-center">
          <Package className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <p className="text-muted-foreground font-semibold mb-2">
            No active shipments
          </p>
          <p className="text-sm text-muted-foreground">
            Your next delivery will appear here once shipped.
          </p>
        </div>
      )}

      {/* Past Shipments */}
      {pastShipments.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold">Past Deliveries</h3>

          {pastShipments.map((shipment) => (
            <ShipmentCard key={shipment.id} shipment={shipment} />
          ))}
        </div>
      )}

      {/* Confirmation Dialog */}
      {confirmingShipment && (
        <DeliveryConfirmDialog
          shipment={confirmingShipment}
          isOpen={!!confirmingShipment}
          onClose={() => setConfirmingShipment(null)}
        />
      )}
    </div>
  );
}

// Shipment Card Component
function ShipmentCard({
  shipment,
  onConfirmDelivery
}: {
  shipment: Shipment;
  onConfirmDelivery?: () => void;
}) {

  const statusConfig = {
    pending: { label: 'Pending', color: 'bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300', icon: Clock },
    processing: { label: 'Processing', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300', icon: Package },
    shipped: { label: 'Shipped', color: 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300', icon: Package },
    in_transit: { label: 'In Transit', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300', icon: Truck },
    out_for_delivery: { label: 'Out for Delivery', color: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300', icon: MapPin },
    delivered: { label: 'Delivered', color: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300', icon: CheckCircle },
    failed: { label: 'Failed', color: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300', icon: Package },
  };

  const config = statusConfig[shipment.status];
  const StatusIcon = config.icon;

  const estimatedDate = new Date(shipment.estimatedDelivery);
  const isDelivered = shipment.status === 'delivered';
  const actualDate = shipment.actualDelivery ? new Date(shipment.actualDelivery) : null;

  return (
    <div className="bg-card rounded-xl p-4 border border-border">
      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        <div className="p-2 bg-primary/10 rounded-lg">
          <StatusIcon className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-semibold">{shipment.id}</h4>
            <span className={cn('px-2 py-0.5 text-xs rounded-full', config.color)}>
              {config.label}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            Ordered: {new Date(shipment.orderDate).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </p>
        </div>
      </div>

      {/* Items */}
      <div className="mb-4">
        <p className="text-sm font-medium mb-2">Items:</p>
        <div className="space-y-1">
          {shipment.items.map((item, index) => (
            <div key={index} className="text-sm text-muted-foreground">
              • {item.productName} ({item.quantity} packs)
            </div>
          ))}
        </div>
      </div>

      {/* Tracking Info */}
      {shipment.trackingNumber && (
        <div className="mb-4 p-3 bg-muted rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Tracking Number</p>
              <p className="text-sm font-mono font-medium">{shipment.trackingNumber}</p>
              {shipment.carrier && (
                <p className="text-xs text-muted-foreground mt-1">via {shipment.carrier}</p>
              )}
            </div>
            {shipment.trackingUrl && (
              <Link href={shipment.trackingUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Delivery Date */}
      <div className="flex items-center gap-2 text-sm mb-4">
        {isDelivered ? (
          <>
            <CheckCircle className="w-4 h-4 text-green-600" />
            <span className="text-green-600 dark:text-green-400 font-medium">
              Delivered on {actualDate?.toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
          </>
        ) : (
          <>
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground">
              Expected: {estimatedDate.toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
              })}
            </span>
          </>
        )}
      </div>

      {/* Actions */}
      {!isDelivered && shipment.status === 'out_for_delivery' && onConfirmDelivery && (
        <Button
          onClick={onConfirmDelivery}
          className="w-full"
          size="sm"
        >
          <CheckCircle className="w-4 h-4 mr-2" />
          Mark as Delivered
        </Button>
      )}

      {shipment.trackingUrl && !isDelivered && shipment.status !== 'out_for_delivery' && (
        <Link href={shipment.trackingUrl} target="_blank" rel="noopener noreferrer">
          <Button variant="outline" size="sm" className="w-full">
            <ExternalLink className="w-4 h-4 mr-2" />
            Track Shipment
          </Button>
        </Link>
      )}
    </div>
  );
}
