import { create } from 'zustand';
import {
  mockProtocolMeta,
  mockStockItems,
  mockTravelPrep,
  mockLeftoversData,
  type ProtocolMeta,
  type StockItem,
  type TravelPrep,
  type Leftovers,
} from '@/lib/mock';

interface ProtocolState {
  protocol: {
    protocolMeta: ProtocolMeta;
    stock: StockItem[];
    leftovers: Leftovers;
  };
  protocolMeta: ProtocolMeta;
  stock: StockItem[];
  leftovers: Leftovers;
  travelPrep: TravelPrep;

  // Actions
  addPack: (itemId: string, quantity: number) => void;
  usePack: (itemId: string, n?: number) => void;
  handleLeftover: (itemId: string, action: 'carry' | 'retire' | 'swap') => void;
  acknowledgeChangeover: () => void;
}

export const useProtocolStore = create<ProtocolState>((set) => ({
  // Initial state from mock
  protocol: {
    protocolMeta: mockProtocolMeta,
    stock: mockStockItems,
    leftovers: mockLeftoversData,
  },
  protocolMeta: mockProtocolMeta,
  stock: mockStockItems,
  leftovers: mockLeftoversData,
  travelPrep: mockTravelPrep,

  // Actions
  addPack: (itemId, quantity) =>
    set((state) => {
      const updatedStock = state.stock.map((item) =>
        item.id === itemId
          ? {
              ...item,
              qtyOnHand: item.qtyOnHand + quantity,
              daysRemaining: Math.floor((item.qtyOnHand + quantity) / item.dosePerDay),
            }
          : item
      );

      return {
        stock: updatedStock,
        protocol: {
          ...state.protocol,
          stock: updatedStock,
        },
      };
    }),

  usePack: (itemId, n = 1) =>
    set((state) => {
      const updatedStock = state.stock.map((item) =>
        item.id === itemId
          ? {
              ...item,
              qtyOnHand: Math.max(0, item.qtyOnHand - n),
              daysRemaining: Math.floor(Math.max(0, item.qtyOnHand - n) / item.dosePerDay),
            }
          : item
      );

      return {
        stock: updatedStock,
        protocol: {
          ...state.protocol,
          stock: updatedStock,
        },
      };
    }),

  handleLeftover: (itemId, action) =>
    set((state) => {
      const leftoverItem = state.protocol.leftovers.items.find((item) => item.id === itemId);
      if (!leftoverItem) return state;

      const updatedStock = [...state.protocol.stock];

      if (action === 'carry') {
        // Add to current stock
        const existingStock = updatedStock.find((s) => s.name === leftoverItem.name);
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

      const updatedLeftovers = {
        ...state.protocol.leftovers,
        items: state.protocol.leftovers.items.map((item) =>
          item.id === itemId ? { ...item, action } : item
        ),
      };

      return {
        protocol: {
          ...state.protocol,
          stock: updatedStock,
          leftovers: updatedLeftovers,
        },
        stock: updatedStock,
        leftovers: updatedLeftovers,
      };
    }),

  acknowledgeChangeover: () =>
    set((state) => {
      const emptyLeftovers = {
        hasLeftovers: false,
        items: [],
        changeoverDate: null,
      };

      return {
        protocol: {
          ...state.protocol,
          leftovers: emptyLeftovers,
        },
        leftovers: emptyLeftovers,
      };
    }),
}));
