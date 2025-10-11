'use client';

import { useState, useEffect } from 'react';
import { useSwipeable } from 'react-swipeable';
import { TimeBlockView } from './TimeBlockView';
import { cn } from '@/lib/utils';
import {
  TimeBlockKey,
  getTimeBlocksInOrder,
  isTimeBlockPast,
  isTimeBlockFuture,
} from '@/lib/utils/timeBlocks';

interface TimeBlockCarouselProps {
  currentBlock: TimeBlockKey;
}

export function TimeBlockCarousel({ currentBlock }: TimeBlockCarouselProps) {
  const [activeBlock, setActiveBlock] = useState<TimeBlockKey>(currentBlock);
  const blocks = getTimeBlocksInOrder();
  const currentIndex = blocks.indexOf(activeBlock);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && currentIndex > 0) {
        setActiveBlock(blocks[currentIndex - 1]);
      } else if (e.key === 'ArrowRight' && currentIndex < blocks.length - 1) {
        setActiveBlock(blocks[currentIndex + 1]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, blocks]);

  // Swipe handlers with haptic feedback
  const handlers = useSwipeable({
    onSwipedLeft: () => {
      if (currentIndex < blocks.length - 1) {
        // Haptic feedback (if supported)
        if (window.navigator && 'vibrate' in window.navigator) {
          window.navigator.vibrate(10);
        }
        setActiveBlock(blocks[currentIndex + 1]);
      }
    },
    onSwipedRight: () => {
      if (currentIndex > 0) {
        // Haptic feedback (if supported)
        if (window.navigator && 'vibrate' in window.navigator) {
          window.navigator.vibrate(10);
        }
        setActiveBlock(blocks[currentIndex - 1]);
      }
    },
    trackMouse: true,
    preventScrollOnSwipe: true,
    trackTouch: true,
  });

  // Determine status for each block
  const getBlockStatus = (blockKey: TimeBlockKey): 'past' | 'current' | 'future' => {
    if (blockKey === currentBlock) return 'current';
    if (isTimeBlockPast(blockKey)) return 'past';
    if (isTimeBlockFuture(blockKey)) return 'future';
    return 'current';
  };

  return (
    <div className="space-y-4">
      {/* Navigation Pills */}
      <div className="flex justify-center gap-2">
        {blocks.map((block) => {
          const isActive = block === activeBlock;
          const isCurrent = block === currentBlock;
          const isPast = isTimeBlockPast(block);

          return (
            <button
              key={block}
              onClick={() => setActiveBlock(block)}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-medium transition-all',
                isActive && 'bg-primary text-primary-foreground scale-105',
                !isActive && isPast && 'bg-green-500/20 text-green-700 dark:text-green-400',
                !isActive && !isPast && !isCurrent && 'bg-muted text-muted-foreground',
                !isActive && isCurrent && 'bg-primary/20 text-primary'
              )}
              aria-label={`View ${block} time block`}
              aria-current={isActive ? 'true' : undefined}
            >
              {block.charAt(0).toUpperCase() + block.slice(1)}
            </button>
          );
        })}
      </div>

      {/* Swipeable Container */}
      <div {...handlers} className="relative">
        {/* Current Block Display */}
        <div className="overflow-hidden">
          <div className="transition-transform duration-300 ease-out">
            <TimeBlockView
              blockKey={activeBlock}
              isActive={activeBlock === currentBlock}
              status={getBlockStatus(activeBlock)}
            />
          </div>
        </div>

        {/* Swipe Indicators */}
        <div className="flex justify-center gap-4 mt-3 text-xs text-muted-foreground">
          {currentIndex > 0 && (
            <span className="animate-pulse">← Swipe for {blocks[currentIndex - 1]}</span>
          )}
          {currentIndex < blocks.length - 1 && (
            <span className="animate-pulse">Swipe for {blocks[currentIndex + 1]} →</span>
          )}
        </div>
      </div>
    </div>
  );
}
