'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Check, Edit, X } from 'lucide-react';
import { useSubscriberStore } from '@/lib/store';

export default function NudgeStudioPage() {
  const [tab, setTab] = useState<'rules' | 'queue' | 'history'>('rules');
  const { nudgeRules, nudgeDrafts, toggleNudgeRule, approveNudge, sendNudge, dismissNudge } =
    useSubscriberStore();

  const pendingDrafts = nudgeDrafts.filter((d) => d.status === 'pending');
  const sentDrafts = nudgeDrafts.filter((d) => d.status === 'sent');

  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-foreground mb-2">Nudge Studio</h1>
        <p className="text-sm text-muted-foreground">Manage automation rules and nudges</p>
      </div>

      <div className="flex gap-2 mb-6">
        <Button
          variant={tab === 'rules' ? 'default' : 'outline'}
          onClick={() => setTab('rules')}
        >
          Rules
        </Button>
        <Button
          variant={tab === 'queue' ? 'default' : 'outline'}
          onClick={() => setTab('queue')}
        >
          Queue ({pendingDrafts.length})
        </Button>
        <Button
          variant={tab === 'history' ? 'default' : 'outline'}
          onClick={() => setTab('history')}
        >
          History
        </Button>
      </div>

      {tab === 'rules' && (
        <div className="space-y-3">
          {nudgeRules.map((rule) => (
            <Card key={rule.key} className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-1">{rule.label}</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {rule.defaultMessageDetailed}
                  </p>
                </div>
                <Switch
                  checked={rule.enabled}
                  onCheckedChange={(v) => toggleNudgeRule(rule.key, v)}
                />
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === 'queue' && (
        <div className="space-y-4">
          {pendingDrafts.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <p>No pending nudges in queue.</p>
            </div>
          ) : (
            pendingDrafts.map((draft) => (
              <Card key={draft.id} className="p-5">
                <div className="mb-3">
                  <h3 className="font-semibold text-foreground">{draft.subscriberName}</h3>
                  <p className="text-sm text-muted-foreground">
                    Trigger: {draft.trigger.replace(/_/g, ' ')}
                  </p>
                </div>

                <div className="bg-muted/50 rounded p-3 mb-4">
                  <p className="text-sm text-foreground">{draft.messageDetailed}</p>
                </div>

                <div className="flex gap-2">
                  <Button size="sm" onClick={() => {
                    approveNudge(draft.id);
                    sendNudge(draft.id);
                  }}>
                    <Check className="w-4 h-4 mr-1" />
                    Approve & Send
                  </Button>
                  <Button variant="outline" size="sm">
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => dismissNudge(draft.id)}>
                    <X className="w-4 h-4 mr-1" />
                    Dismiss
                  </Button>
                </div>
              </Card>
            ))
          )}
        </div>
      )}

      {tab === 'history' && (
        <div className="space-y-3">
          {sentDrafts.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <p>No sent nudges yet.</p>
            </div>
          ) : (
            sentDrafts.map((draft) => (
              <Card key={draft.id} className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-foreground">{draft.subscriberName}</h3>
                    <p className="text-sm text-muted-foreground">
                      {draft.trigger.replace(/_/g, ' ')}
                    </p>
                  </div>
                  {draft.openedAt && <Badge variant="secondary">Opened ✓</Badge>}
                </div>
                <p className="text-sm text-foreground">{draft.messageSimple}</p>
                {draft.sentAtISO && (
                  <p className="text-xs text-muted-foreground mt-2">
                    Sent{' '}
                    {new Date(draft.sentAtISO).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      hour: 'numeric',
                      minute: '2-digit',
                    })}
                  </p>
                )}
              </Card>
            ))
          )}
        </div>
      )}
    </>
  );
}
