import { create } from 'zustand';

export interface ShipmentItem {
  productId: string;
  productName: string;
  quantity: number;
}

export interface Shipment {
  id: string;
  orderDate: string; // ISO date
  status: 'pending' | 'processing' | 'shipped' | 'in_transit' | 'out_for_delivery' | 'delivered' | 'failed';
  items: ShipmentItem[];
  trackingNumber?: string;
  trackingUrl?: string;
  carrier?: string;
  estimatedDelivery: string; // ISO date
  actualDelivery?: string; // ISO date
  notes?: string;
}

interface DeliveryState {
  shipments: Shipment[];

  // Actions
  addShipment: (shipment: Omit<Shipment, 'id'>) => void;
  updateShipmentStatus: (shipmentId: string, status: Shipment['status']) => void;
  markDelivered: (shipmentId: string) => void;
  addTrackingInfo: (shipmentId: string, trackingNumber: string, trackingUrl: string, carrier: string) => void;
}

export const useDeliveryStore = create<DeliveryState>((set) => ({
  // Initial state - mock data
  shipments: [
    {
      id: 'SH-2024-001',
      orderDate: '2024-10-01T10:00:00Z',
      status: 'out_for_delivery',
      items: [
        { productId: 'morning-pack-a', productName: 'Morning Pack A', quantity: 30 },
        { productId: 'evening-pack-b', productName: 'Evening Pack B', quantity: 30 },
      ],
      trackingNumber: 'TRK123456789',
      trackingUrl: 'https://tracking.example.com/TRK123456789',
      carrier: 'BlueDart',
      estimatedDelivery: '2024-10-12T18:00:00Z',
    },
    {
      id: 'SH-2024-002',
      orderDate: '2024-09-15T10:00:00Z',
      status: 'delivered',
      items: [
        { productId: 'morning-pack-a', productName: 'Morning Pack A', quantity: 30 },
      ],
      trackingNumber: 'TRK987654321',
      trackingUrl: 'https://tracking.example.com/TRK987654321',
      carrier: 'Delhivery',
      estimatedDelivery: '2024-09-20T18:00:00Z',
      actualDelivery: '2024-09-20T15:30:00Z',
    },
  ],

  // Actions
  addShipment: (shipment) =>
    set((state) => ({
      shipments: [
        {
          ...shipment,
          id: `SH-${Date.now()}`,
        },
        ...state.shipments,
      ],
    })),

  updateShipmentStatus: (shipmentId, status) =>
    set((state) => ({
      shipments: state.shipments.map((shipment) =>
        shipment.id === shipmentId
          ? { ...shipment, status }
          : shipment
      ),
    })),

  markDelivered: (shipmentId) =>
    set((state) => ({
      shipments: state.shipments.map((shipment) =>
        shipment.id === shipmentId
          ? {
              ...shipment,
              status: 'delivered' as const,
              actualDelivery: new Date().toISOString(),
            }
          : shipment
      ),
    })),

  addTrackingInfo: (shipmentId, trackingNumber, trackingUrl, carrier) =>
    set((state) => ({
      shipments: state.shipments.map((shipment) =>
        shipment.id === shipmentId
          ? { ...shipment, trackingNumber, trackingUrl, carrier }
          : shipment
      ),
    })),
}));
