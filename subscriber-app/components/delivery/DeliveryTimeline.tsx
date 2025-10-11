'use client';

import { Check, Circle, Package, Truck, MapPin, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Shipment } from '@/lib/stores';

interface DeliveryTimelineProps {
  shipment: Shipment;
}

export function DeliveryTimeline({ shipment }: DeliveryTimelineProps) {
  const steps = [
    { key: 'pending', label: 'Order Placed', icon: Package },
    { key: 'processing', label: 'Processing', icon: Package },
    { key: 'shipped', label: 'Shipped', icon: Truck },
    { key: 'in_transit', label: 'In Transit', icon: Truck },
    { key: 'out_for_delivery', label: 'Out for Delivery', icon: MapPin },
    { key: 'delivered', label: 'Delivered', icon: CheckCircle },
  ];

  const statusOrder = ['pending', 'processing', 'shipped', 'in_transit', 'out_for_delivery', 'delivered'];
  const currentIndex = statusOrder.indexOf(shipment.status);

  return (
    <div className="space-y-4">
      <h4 className="font-semibold text-sm">Delivery Progress</h4>
      <div className="space-y-3">
        {steps.map((step, index) => {
          const isCompleted = index <= currentIndex;
          const isCurrent = index === currentIndex;

          return (
            <div key={step.key} className="flex items-start gap-3">
              {/* Icon */}
              <div className={cn(
                'flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center',
                isCompleted ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground',
                isCurrent && 'ring-2 ring-primary ring-offset-2'
              )}>
                {isCompleted ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Circle className="w-4 h-4" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 pt-1">
                <p className={cn(
                  'font-medium text-sm',
                  isCompleted ? 'text-foreground' : 'text-muted-foreground'
                )}>
                  {step.label}
                </p>
                {isCurrent && (
                  <p className="text-xs text-primary mt-1">Current Status</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
