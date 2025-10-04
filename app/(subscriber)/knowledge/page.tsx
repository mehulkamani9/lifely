'use client';

import { useState } from 'react';
import { useSubscriberStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import { Search, FileText, Headphones, Video, BookmarkIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function KnowledgePage() {
  const router = useRouter();
  const { knowledgeItems, playlists, bookmarks, completions, knowledgeLangPref } = useSubscriberStore();
  const [search, setSearch] = useState('');

  // Filter items
  const filteredItems = knowledgeItems.filter((item) => {
    if (!search) return true;
    const searchLower = search.toLowerCase();
    return (
      item.title.toLowerCase().includes(searchLower) ||
      item.simple[knowledgeLangPref]?.toLowerCase().includes(searchLower) ||
      item.detailed[knowledgeLangPref]?.toLowerCase().includes(searchLower)
    );
  });

  // Get user's playlists
  const subscriberId = 'sub-001';
  const myPlaylists = playlists.filter((pl) => pl.assignedTo?.includes(subscriberId));

  // Get bookmarked items
  const bookmarkedItems = knowledgeItems.filter((item) =>
    bookmarks.some((b) => b.itemId === item.id)
  );

  const formatIcon = (format: string) => {
    switch (format) {
      case 'article':
        return <FileText className="w-4 h-4" />;
      case 'audio':
        return <Headphones className="w-4 h-4" />;
      case 'video':
        return <Video className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const isCompleted = (itemId: string) =>
    completions.some((c) => c.itemId === itemId);

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 via-white to-white pb-20">
      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Knowledge</h1>
          <p className="text-sm text-gray-600 mt-1">
            Learn in small steps. Toggle simple or detailed any time.
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Search topics (e.g., late dinners, hydration)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Your Playlists */}
        {myPlaylists.length > 0 && (
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Playlists</h2>
            <div className="space-y-3">
              {myPlaylists.map((playlist) => {
                const completed = playlist.items.filter((id) => isCompleted(id)).length;
                const total = playlist.items.length;
                const progress = total > 0 ? (completed / total) * 100 : 0;

                return (
                  <button
                    key={playlist.id}
                    onClick={() => router.push(`/knowledge/playlist/${playlist.id}`)}
                    className="w-full bg-white rounded-xl border border-gray-200 p-4 text-left hover:shadow-md transition-shadow"
                  >
                    <h3 className="font-semibold text-gray-900">{playlist.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{playlist.description}</p>
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                        <span>
                          {completed} / {total} completed
                        </span>
                        <span>{Math.round(progress)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div
                          className="bg-teal-600 h-1.5 rounded-full"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Bookmarks */}
        {bookmarkedItems.length > 0 && (
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Bookmarks</h2>
            <div className="flex overflow-x-auto gap-3 pb-2">
              {bookmarkedItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => router.push(`/knowledge/item/${item.id}`)}
                  className="flex-shrink-0 w-48 bg-white rounded-xl border border-gray-200 p-3 text-left hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-2 text-teal-600 mb-2">
                    {formatIcon(item.format)}
                    <span className="text-xs font-medium">{item.format}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-gray-900 line-clamp-2">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">{item.durationMins} min</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* All Topics */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">All Topics</h2>
          {filteredItems.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p>No topics found. Try a different search.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filteredItems.map((item) => {
                const completed = isCompleted(item.id);
                const bookmarked = bookmarks.some((b) => b.itemId === item.id);

                return (
                  <button
                    key={item.id}
                    onClick={() => router.push(`/knowledge/item/${item.id}`)}
                    className="bg-white rounded-xl border border-gray-200 p-4 text-left hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          {formatIcon(item.format)}
                          <span className="text-xs font-medium text-teal-600 uppercase">
                            {item.format}
                          </span>
                          {item.cmsId && (
                            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                              CMS
                            </span>
                          )}
                        </div>
                        <h3 className="font-semibold text-gray-900">{item.title}</h3>
                        <div className="flex items-center gap-2 mt-2 flex-wrap">
                          {item.axis.slice(0, 2).map((axis) => (
                            <span
                              key={axis}
                              className="text-xs bg-teal-100 text-teal-800 px-2 py-0.5 rounded"
                            >
                              {axis}
                            </span>
                          ))}
                          <span className="text-xs text-gray-500">{item.durationMins} min</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        {bookmarked && <BookmarkIcon className="w-5 h-5 text-teal-600 fill-current" />}
                        {completed && (
                          <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded">
                            Done
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
