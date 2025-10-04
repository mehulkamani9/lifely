'use client';

import { useParams, useRouter } from 'next/navigation';
import { useSubscriberStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { ArrowLeft, BookmarkIcon, Check, Share2, FileText, Headphones, Video } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export default function KnowledgeItemPage() {
  const params = useParams();
  const router = useRouter();
  const itemId = params.id as string;

  const {
    knowledgeItems,
    bookmarks,
    completions,
    knowledgeLangPref,
    knowledgeViewPref,
    setKnowledgeLang,
    setKnowledgeView,
    toggleBookmark,
    markComplete,
  } = useSubscriberStore();

  const item = knowledgeItems.find((i) => i.id === itemId);

  if (!item) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Content not found</h1>
          <Button variant="outline" onClick={() => router.back()} className="mt-4">
            Go back
          </Button>
        </div>
      </div>
    );
  }

  const isBookmarked = bookmarks.some((b) => b.itemId === itemId);
  const isCompleted = completions.some((c) => c.itemId === itemId);

  const currentLang = item.languages.includes(knowledgeLangPref) ? knowledgeLangPref : item.languages[0];
  const content = knowledgeViewPref === 'simple' ? item.simple[currentLang] : item.detailed[currentLang];
  const takeaways = item.keyTakeaways[currentLang];

  const formatIcon = () => {
    switch (item.format) {
      case 'article':
        return <FileText className="w-5 h-5" />;
      case 'audio':
        return <Headphones className="w-5 h-5" />;
      case 'video':
        return <Video className="w-5 h-5" />;
    }
  };

  const handleShare = () => {
    alert('Shared to Messages composer (mock)');
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <Button variant="ghost" size="sm" onClick={() => router.back()} className="mb-3">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>

          <div className="flex items-center gap-2 mb-2">
            {formatIcon()}
            <span className="text-sm font-medium text-teal-600 uppercase">{item.format}</span>
            <span className="text-sm text-gray-500">• {item.durationMins} min</span>
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h1>

          <div className="flex items-center gap-2 flex-wrap mb-3">
            {item.axis.map((axis) => (
              <span key={axis} className="text-xs bg-teal-100 text-teal-800 px-2 py-1 rounded">
                {axis}
              </span>
            ))}
            {item.cmsId && (
              <button
                onClick={() => alert('Open CMS (mock)')}
                className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded hover:bg-gray-200"
              >
                Managed in CMS
              </button>
            )}
          </div>

          {/* Language & View Toggle */}
          <div className="flex items-center gap-4">
            {/* Language Selector */}
            {item.languages.length > 1 && (
              <div className="flex bg-gray-100 rounded-lg p-1">
                {item.languages.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setKnowledgeLang(lang)}
                    className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                      currentLang === lang
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                    aria-label={`Language: ${lang.toUpperCase()}`}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>
            )}

            {/* Simple/Detailed Toggle */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setKnowledgeView('simple')}
                className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                  knowledgeViewPref === 'simple'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Simple
              </button>
              <button
                onClick={() => setKnowledgeView('detailed')}
                className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                  knowledgeViewPref === 'detailed'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Detailed
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 py-6">
        {/* Mock Audio/Video Player */}
        {item.format === 'audio' && (
          <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 mb-6">
            <div className="flex items-center gap-4">
              <button className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center text-white">
                ▶
              </button>
              <div className="flex-1">
                <div className="h-2 bg-teal-200 rounded-full overflow-hidden">
                  <div className="h-full bg-teal-600 w-1/3" />
                </div>
                <div className="flex justify-between text-xs text-teal-700 mt-1">
                  <span>1:45</span>
                  <span>{item.durationMins}:00</span>
                </div>
              </div>
              <button className="text-sm text-teal-700">1.0x</button>
            </div>
          </div>
        )}

        {item.format === 'video' && (
          <div className="bg-gray-100 rounded-xl overflow-hidden mb-6 aspect-video flex items-center justify-center">
            <button className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center text-white text-2xl">
              ▶
            </button>
          </div>
        )}

        {/* Main Content */}
        <div className="prose prose-sm max-w-none mb-8">
          <ReactMarkdown>{content || 'Content not available in this language.'}</ReactMarkdown>
        </div>

        {/* Key Takeaways */}
        {takeaways && takeaways.length > 0 && (
          <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 mb-8">
            <h2 className="text-lg font-semibold text-teal-900 mb-3">Key takeaways</h2>
            <ul className="space-y-2">
              {takeaways.map((takeaway, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-teal-800">
                  <span className="text-teal-600 mt-0.5">✓</span>
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap gap-3">
          <Button
            variant={isCompleted ? 'outline' : 'default'}
            onClick={() => markComplete(itemId)}
            disabled={isCompleted}
          >
            <Check className="w-4 h-4 mr-2" />
            {isCompleted ? 'Completed' : 'Mark complete'}
          </Button>

          <Button variant="outline" onClick={() => toggleBookmark(itemId)}>
            <BookmarkIcon
              className={`w-4 h-4 mr-2 ${isBookmarked ? 'fill-current' : ''}`}
            />
            {isBookmarked ? 'Saved' : 'Save bookmark'}
          </Button>

          <Button variant="outline" onClick={handleShare}>
            <Share2 className="w-4 h-4 mr-2" />
            Share with counselor
          </Button>
        </div>
      </div>
    </div>
  );
}
