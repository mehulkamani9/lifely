import { useDeliveryStore, useProtocolStore } from '@/lib/stores';
import type { Shipment } from '@/lib/stores';
import { toast } from 'sonner';

export function useDeliveryStockSync() {
  const { markDelivered } = useDeliveryStore();
  const { stock, addPack } = useProtocolStore();

  /**
   * Process delivery and update stock
   * Returns success status and updated stock items
   */
  const processDelivery = (shipment: Shipment): { success: boolean; updatedItems: string[] } => {
    const updatedItems: string[] = [];

    // For each item in shipment, find matching stock item and add quantity
    shipment.items.forEach((shipmentItem) => {
      // Find stock item by matching product name or ID
      const stockItem = stock.find(
        (s) =>
          s.id === shipmentItem.productId ||
          s.name.toLowerCase().includes(shipmentItem.productName.toLowerCase())
      );

      if (stockItem) {
        addPack(stockItem.id, shipmentItem.quantity);
        updatedItems.push(stockItem.name);
      }
    });

    // Mark shipment as delivered
    markDelivered(shipment.id);

    // Show success toast
    if (updatedItems.length > 0) {
      toast.success(`Stock updated! Added ${updatedItems.length} item(s).`);
    }

    return {
      success: updatedItems.length > 0,
      updatedItems,
    };
  };

  /**
   * Preview what would be updated without making changes
   */
  const previewDeliveryUpdate = (shipment: Shipment) => {
    const matches: Array<{
      shipmentItem: string;
      stockItem: string | null;
      quantity: number;
      willUpdate: boolean;
    }> = [];

    shipment.items.forEach((shipmentItem) => {
      const stockItem = stock.find(
        (s) =>
          s.id === shipmentItem.productId ||
          s.name.toLowerCase().includes(shipmentItem.productName.toLowerCase())
      );

      matches.push({
        shipmentItem: shipmentItem.productName,
        stockItem: stockItem?.name || null,
        quantity: shipmentItem.quantity,
        willUpdate: !!stockItem,
      });
    });

    return matches;
  };

  return {
    processDelivery,
    previewDeliveryUpdate,
  };
}
