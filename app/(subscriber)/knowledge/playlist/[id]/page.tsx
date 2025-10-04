'use client';

import { useParams, useRouter } from 'next/navigation';
import { useSubscriberStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { ArrowLeft, FileText, Headphones, Video, Check, Star } from 'lucide-react';

export default function PlaylistDetailPage() {
  const params = useParams();
  const router = useRouter();
  const playlistId = params.id as string;

  const { playlists, knowledgeItems, completions } = useSubscriberStore();

  const playlist = playlists.find((p) => p.id === playlistId);

  if (!playlist) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Playlist not found</h1>
          <Button variant="outline" onClick={() => router.back()} className="mt-4">
            Go back
          </Button>
        </div>
      </div>
    );
  }

  const items = playlist.items
    .map((id) => knowledgeItems.find((item) => item.id === id))
    .filter(Boolean);

  const completedCount = playlist.items.filter((id) =>
    completions.some((c) => c.itemId === id)
  ).length;
  const totalCount = playlist.items.length;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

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

  const isCompleted = (itemId: string) => completions.some((c) => c.itemId === itemId);
  const isMustWatch = (itemId: string) => playlist.mustWatchIds?.includes(itemId);

  const firstIncomplete = items.find((item) => item && !isCompleted(item.id));

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 via-white to-white pb-20">
      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Header */}
        <Button variant="ghost" size="sm" onClick={() => router.back()} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Knowledge
        </Button>

        <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{playlist.title}</h1>
          <p className="text-gray-600 mb-4">{playlist.description}</p>

          <div className="flex items-center gap-2 flex-wrap mb-4">
            {playlist.axis.map((axis) => (
              <span key={axis} className="text-xs bg-teal-100 text-teal-800 px-2 py-1 rounded">
                {axis}
              </span>
            ))}
            <span className="text-xs text-gray-500">
              Est. {items.reduce((sum, item) => sum + (item?.durationMins || 0), 0)} min
            </span>
          </div>

          {/* Progress */}
          <div>
            <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
              <span>{completedCount} / {totalCount} completed</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-teal-600 h-2 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {playlist.publishedAtISO && (
            <p className="text-xs text-gray-500 mt-4">Assigned by your counselor</p>
          )}
        </div>

        {/* Items List */}
        <div className="space-y-3">
          {items.map((item, index) => {
            if (!item) return null;

            const completed = isCompleted(item.id);
            const mustWatch = isMustWatch(item.id);

            return (
              <button
                key={item.id}
                onClick={() => router.push(`/knowledge/item/${item.id}`)}
                className="w-full bg-white rounded-xl border border-gray-200 p-4 text-left hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center text-sm font-semibold">
                    {index + 1}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {formatIcon(item.format)}
                      <span className="text-xs font-medium text-teal-600 uppercase">
                        {item.format}
                      </span>
                      {mustWatch && (
                        <div className="flex items-center gap-1 text-amber-600">
                          <Star className="w-3 h-3 fill-current" />
                          <span className="text-xs font-medium">Must-watch</span>
                        </div>
                      )}
                    </div>

                    <h3 className="font-semibold text-gray-900">{item.title}</h3>

                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs text-gray-500">{item.durationMins} min</span>
                      {completed && (
                        <span className="flex items-center gap-1 text-xs text-green-700">
                          <Check className="w-3 h-3" />
                          Completed
                        </span>
                      )}
                      {!completed && (
                        <span className="text-xs text-gray-500">New</span>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* CTA */}
        {firstIncomplete && (
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
            <div className="max-w-2xl mx-auto">
              <Button
                onClick={() => router.push(`/knowledge/item/${firstIncomplete.id}`)}
                className="w-full"
                size="lg"
              >
                {completedCount === 0 ? 'Start playlist' : 'Continue'}
              </Button>
            </div>
          </div>
        )}

        {completedCount === totalCount && totalCount > 0 && (
          <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Check className="w-6 h-6 text-green-700" />
            </div>
            <h3 className="font-semibold text-green-900 mb-1">Playlist completed!</h3>
            <p className="text-sm text-green-700">Great work on finishing all items.</p>
          </div>
        )}
      </div>
    </div>
  );
}
