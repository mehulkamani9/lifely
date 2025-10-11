'use client';

import { Package, Calendar, TrendingUp, Archive, Truck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { useProtocolStore } from '@/lib/stores';
import type { StockItem } from '@/lib/mock';

export default function ProtocolPage() {
  const { protocolMeta, stock, leftovers } = useProtocolStore();

  // Calculate total packs and coverage
  const totalPacks = stock.reduce((sum, item) => sum + item.qtyOnHand, 0);
  const lowStockItems = stock.filter(item => item.daysRemaining <= 7);
  const avgDaysPerPack = 0.5; // 2 packs per day
  const coverageDays = Math.floor(totalPacks * avgDaysPerPack);
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - protocolMeta.day);

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <header>
        <h1 className="text-2xl font-bold text-foreground">My Protocol</h1>
        <p className="text-sm text-muted-foreground">
          Current supplement regimen
        </p>
      </header>

      {/* Protocol Card */}
      <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-2xl p-6 border border-purple-200 dark:border-purple-800">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-1">
              Current Protocol
            </h2>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-purple-600 dark:text-purple-400">
                v{protocolMeta.version}
              </span>
              <span className="text-lg text-muted-foreground">
                Day {protocolMeta.day}
              </span>
            </div>
          </div>
          <div className="w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center">
            <Package className="w-8 h-8 text-purple-600 dark:text-purple-400" />
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          Started: {startDate.toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
          })}
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        <StatCard
          icon={Package}
          label="Total Packs"
          value={totalPacks}
          color="text-blue-600"
        />
        <StatCard
          icon={Calendar}
          label="Coverage"
          value={`${coverageDays} days`}
          color="text-green-600"
        />
        <StatCard
          icon={TrendingUp}
          label="Low Stock"
          value={lowStockItems.length}
          color={lowStockItems.length > 0 ? 'text-amber-600' : 'text-green-600'}
        />
      </div>

      {/* Quick Actions */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-muted-foreground">Manage</h3>
        <div className="grid gap-3">
          <Link href={ROUTES.PROTOCOL_STOCK}>
            <ActionCard
              icon={Package}
              title="Stock & Coverage"
              description="View inventory and calculate coverage"
              badge={lowStockItems.length > 0 ? `${lowStockItems.length} low` : undefined}
            />
          </Link>

          <Link href={ROUTES.PROTOCOL_DELIVERY}>
            <ActionCard
              icon={Truck}
              title="Delivery Tracking"
              description="Track incoming shipments"
            />
          </Link>

          <Link href={ROUTES.LEFTOVERS}>
            <ActionCard
              icon={Archive}
              title="Leftover Manager"
              description="Handle protocol changeover items"
              badge={leftovers.items.length > 0 ? `${leftovers.items.length} items` : undefined}
            />
          </Link>
        </div>
      </div>

      {/* Current Items List */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-muted-foreground">Protocol Items</h3>
        <div className="space-y-2">
          {stock.map((item) => (
            <ProtocolItemCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

// Helper Components
interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: number | string;
  color: string;
}

function StatCard({ icon: Icon, label, value, color }: StatCardProps) {
  return (
    <div className="bg-card rounded-xl p-3 border border-border">
      <Icon className={`w-5 h-5 mb-2 ${color}`} />
      <div className="text-xs text-muted-foreground mb-1">{label}</div>
      <div className="text-xl font-bold">{value}</div>
    </div>
  );
}

interface ActionCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  badge?: string;
}

function ActionCard({ icon: Icon, title, description, badge }: ActionCardProps) {
  return (
    <div className="bg-card rounded-xl p-4 border border-border hover:border-primary transition-colors">
      <div className="flex items-start gap-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h4 className="font-semibold">{title}</h4>
            {badge && (
              <span className="px-2 py-0.5 bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300 text-xs rounded-full">
                {badge}
              </span>
            )}
          </div>
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        </div>
      </div>
    </div>
  );
}

function ProtocolItemCard({ item }: { item: StockItem }) {
  const isLowStock = item.daysRemaining <= 7;

  return (
    <div className="bg-card rounded-lg p-4 border border-border">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <h4 className="font-semibold">{item.name}</h4>
          <p className="text-sm text-muted-foreground mt-1">
            {item.dosePerDay}x daily • {item.instructions}
          </p>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold">{item.qtyOnHand}</div>
          <div className={`text-xs ${isLowStock ? 'text-amber-600' : 'text-muted-foreground'}`}>
            {item.daysRemaining} days
          </div>
        </div>
      </div>
    </div>
  );
}
