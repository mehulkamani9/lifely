'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from '@/components/ui/drawer';
import { useSubscriberStore } from '@/lib/store';
import type { Script } from '@/lib/mock';

export default function ScriptLibraryPage() {
  const { scripts } = useSubscriberStore();
  const [search, setSearch] = useState('');
  const [selectedScript, setSelectedScript] = useState<Script | null>(null);

  const filteredScripts = scripts.filter(
    (script) =>
      script.title.toLowerCase().includes(search.toLowerCase()) ||
      script.category.toLowerCase().includes(search.toLowerCase())
  );

  const categoryColors: Record<string, string> = {
    travel: 'bg-blue-100 text-blue-800',
    flare: 'bg-red-100 text-red-800',
    pause: 'bg-yellow-100 text-yellow-800',
    late_dinner: 'bg-purple-100 text-purple-800',
    hydration: 'bg-cyan-100 text-cyan-800',
    changeover: 'bg-green-100 text-green-800',
  };

  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-foreground mb-2">Script Library</h1>
        <p className="text-sm text-muted-foreground">Ready responses for common scenarios</p>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search scripts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="space-y-3">
        {filteredScripts.map((script) => (
          <Card
            key={script.id}
            className="p-5 cursor-pointer hover:border-primary transition-colors"
            onClick={() => setSelectedScript(script)}
          >
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold text-foreground">{script.title}</h3>
              <Badge
                className={`text-xs ${
                  categoryColors[script.category] || 'bg-gray-100 text-gray-800'
                }`}
              >
                {script.category.replace(/_/g, ' ')}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">{script.short}</p>
          </Card>
        ))}
      </div>

      {selectedScript && (
        <Drawer open={!!selectedScript} onOpenChange={() => setSelectedScript(null)}>
          <DrawerContent className="h-[85vh] overflow-y-auto">
            <DrawerHeader>
              <DrawerTitle>{selectedScript.title}</DrawerTitle>
            </DrawerHeader>

            <div className="px-6 pb-6 space-y-6">
              <div>
                <h3 className="font-semibold text-foreground mb-2">Short Version</h3>
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="text-sm text-foreground">{selectedScript.short}</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-2">Expanded Version</h3>
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="text-sm text-foreground leading-relaxed">
                    {selectedScript.expanded}
                  </p>
                </div>
              </div>

              {selectedScript.tokens && selectedScript.tokens.length > 0 && (
                <div>
                  <h3 className="font-semibold text-foreground mb-2">
                    Personalization Tokens
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedScript.tokens.map((token, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {token}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <Button
                className="w-full"
                onClick={() => {
                  // Mock integration with messages
                  alert('Added to composer!');
                  setSelectedScript(null);
                }}
              >
                Insert into Message
              </Button>
            </div>
          </DrawerContent>
        </Drawer>
      )}
    </>
  );
}
