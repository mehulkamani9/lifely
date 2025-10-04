'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { ItemCard } from './ItemCard';
import { GuardrailBanner } from './GuardrailBanner';
import type { TimeBlockKey, PlanItem } from '@/lib/mock';

interface TimeBlockProps {
  blockKey: TimeBlockKey;
  title: string;
  windowLabel: string;
  items: PlanItem[];
  isCurrentBlock?: boolean;
  showChangeoverBanner?: boolean;
  onChangeoverResponse?: (response: 'good' | 'off') => void;
}

export function TimeBlock({
  blockKey,
  title,
  windowLabel,
  items,
  isCurrentBlock = false,
  showChangeoverBanner = false,
  onChangeoverResponse,
}: TimeBlockProps) {
  const [isExpanded, setIsExpanded] = useState(isCurrentBlock || blockKey === 'morning');

  const completedCount = items.filter((item) => item.status === 'taken').length;
  const totalCount = items.length;
  const progressPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  const getBlockIcon = () => {
    switch (blockKey) {
      case 'morning':
        return '🌅';
      case 'afternoon':
        return '☀️';
      case 'evening':
        return '🌆';
      case 'bedtime':
        return '🌙';
      default:
        return '';
    }
  };

  return (
    <Card className="mb-4 overflow-hidden rounded-2xl shadow-sm border-border">
      {/* Block Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={cn(
          'w-full p-5 flex items-center justify-between',
          'hover:bg-secondary/30 transition-colors',
          'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-inset'
        )}
        aria-expanded={isExpanded}
        aria-controls={`block-${blockKey}`}
      >
        <div className="flex items-center gap-3 flex-1">
          <span className="text-2xl">{getBlockIcon()}</span>
          <div className="text-left">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-lg font-bold text-foreground capitalize">{title}</h2>
              <span className="text-sm text-muted-foreground">({windowLabel})</span>
              {isCurrentBlock && (
                <Badge
                  variant="secondary"
                  className="text-xs bg-accent/20 text-accent-foreground border-accent/30"
                >
                  Now
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground">
                {completedCount}/{totalCount} done
              </span>
              {/* Progress Bar */}
              <div className="w-24 h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="ml-2">
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          )}
        </div>
      </button>

      {/* Block Content */}
      {isExpanded && (
        <div
          id={`block-${blockKey}`}
          className="px-5 pb-5 animate-in slide-in-from-top-2 duration-200"
        >
          {/* Changeover Banner (Day 1 or Day 3) */}
          {showChangeoverBanner && onChangeoverResponse && (
            <div className="mb-4">
              <GuardrailBanner
                type="changeover"
                message="How is the new plan feeling?"
                action={{
                  label: 'All good',
                  onClick: () => onChangeoverResponse('good'),
                }}
              />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onChangeoverResponse('off')}
                className="w-full text-xs text-muted-foreground hover:text-foreground"
              >
                Felt off
              </Button>
            </div>
          )}

          {/* Items */}
          {items.length > 0 ? (
            <div className="space-y-4">
              {items.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-8">
              No items scheduled for this block
            </p>
          )}
        </div>
      )}
    </Card>
  );
}
