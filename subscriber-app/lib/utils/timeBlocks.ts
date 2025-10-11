export type TimeBlockKey = 'morning' | 'afternoon' | 'evening' | 'bedtime';

interface TimeWindow {
  start: number; // Hour in 24h format
  end: number;
  label: string;
}

export const TIME_WINDOWS: Record<TimeBlockKey, TimeWindow> = {
  morning: {
    start: 6,
    end: 12,
    label: '6 AM - 12 PM',
  },
  afternoon: {
    start: 12,
    end: 17,
    label: '12 PM - 5 PM',
  },
  evening: {
    start: 17,
    end: 22,
    label: '5 PM - 10 PM',
  },
  bedtime: {
    start: 22,
    end: 6, // Wraps to next day
    label: '10 PM - 6 AM',
  },
};

/**
 * Get the current time block based on the current hour
 */
export function getCurrentTimeBlock(now: Date = new Date()): TimeBlockKey {
  const hour = now.getHours();

  if (hour >= TIME_WINDOWS.morning.start && hour < TIME_WINDOWS.morning.end) {
    return 'morning';
  }
  if (hour >= TIME_WINDOWS.afternoon.start && hour < TIME_WINDOWS.afternoon.end) {
    return 'afternoon';
  }
  if (hour >= TIME_WINDOWS.evening.start && hour < TIME_WINDOWS.evening.end) {
    return 'evening';
  }
  return 'bedtime';
}

/**
 * Get all time blocks in order
 */
export function getTimeBlocksInOrder(): TimeBlockKey[] {
  return ['morning', 'afternoon', 'evening', 'bedtime'];
}

/**
 * Get the next time block
 */
export function getNextTimeBlock(current: TimeBlockKey): TimeBlockKey | null {
  const blocks = getTimeBlocksInOrder();
  const currentIndex = blocks.indexOf(current);

  if (currentIndex === -1 || currentIndex === blocks.length - 1) {
    return null;
  }

  return blocks[currentIndex + 1];
}

/**
 * Get the previous time block
 */
export function getPreviousTimeBlock(current: TimeBlockKey): TimeBlockKey | null {
  const blocks = getTimeBlocksInOrder();
  const currentIndex = blocks.indexOf(current);

  if (currentIndex <= 0) {
    return null;
  }

  return blocks[currentIndex - 1];
}

/**
 * Check if a time block is in the past (completed)
 */
export function isTimeBlockPast(blockKey: TimeBlockKey, now: Date = new Date()): boolean {
  const currentBlock = getCurrentTimeBlock(now);
  const blocks = getTimeBlocksInOrder();
  const currentIndex = blocks.indexOf(currentBlock);
  const blockIndex = blocks.indexOf(blockKey);

  return blockIndex < currentIndex;
}

/**
 * Check if a time block is in the future (upcoming)
 */
export function isTimeBlockFuture(blockKey: TimeBlockKey, now: Date = new Date()): boolean {
  const currentBlock = getCurrentTimeBlock(now);
  const blocks = getTimeBlocksInOrder();
  const currentIndex = blocks.indexOf(currentBlock);
  const blockIndex = blocks.indexOf(blockKey);

  return blockIndex > currentIndex;
}

/**
 * Get display label for time block with time window
 */
export function getTimeBlockLabel(blockKey: TimeBlockKey): string {
  const block = blockKey.charAt(0).toUpperCase() + blockKey.slice(1);
  const window = TIME_WINDOWS[blockKey];
  return `${block} (${window.label})`;
}
