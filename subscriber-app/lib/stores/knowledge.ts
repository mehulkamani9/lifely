import { create } from 'zustand';

interface KnowledgeState {
  items: unknown[];
  playlists: unknown[];
  bookmarks: string[];

  // Actions
  toggleBookmark: (itemId: string) => void;
}

export const useKnowledgeStore = create<KnowledgeState>((set) => ({
  items: [],
  playlists: [],
  bookmarks: [],

  toggleBookmark: (itemId) =>
    set((state) => ({
      bookmarks: state.bookmarks.includes(itemId)
        ? state.bookmarks.filter((id) => id !== itemId)
        : [...state.bookmarks, itemId],
    })),
}));
