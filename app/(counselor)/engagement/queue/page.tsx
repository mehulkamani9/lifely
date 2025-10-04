'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Edit } from 'lucide-react';
import { useSubscriberStore } from '@/lib/store';

export default function ApprovalsQueuePage() {
  const { weeklySummary, monthlyReview, nudgeDrafts, approveWeekly, approveMonthly } =
    useSubscriberStore();

  const pendingNudges = nudgeDrafts.filter((d) => d.status === 'pending');

  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-foreground mb-2">Approvals Queue</h1>
        <p className="text-sm text-muted-foreground">
          Review and approve weekly summaries, monthly reviews, and nudges
        </p>
      </div>

      {!weeklySummary.approvedAtISO && (
        <Card className="p-5 mb-4">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-semibold text-foreground">Weekly Summary</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Adherence {weeklySummary.adherencePct}% · FAS {weeklySummary.fas}
              </p>
            </div>
            <Badge variant="secondary">Pending</Badge>
          </div>

          <div className="flex gap-2">
            <Button size="sm" onClick={approveWeekly}>
              <Check className="w-4 h-4 mr-1" />
              Approve
            </Button>
            <Button variant="outline" size="sm">
              <Edit className="w-4 h-4 mr-1" />
              Edit
            </Button>
          </div>
        </Card>
      )}

      {!monthlyReview.approvedAtISO && (
        <Card className="p-5 mb-4">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-semibold text-foreground">Monthly Review</h3>
              <p className="text-sm text-muted-foreground mt-1">
                {monthlyReview.monthLabel} · HMS {monthlyReview.hms.score}
              </p>
            </div>
            <Badge variant="secondary">Pending</Badge>
          </div>

          <div className="flex gap-2">
            <Button size="sm" onClick={approveMonthly}>
              <Check className="w-4 h-4 mr-1" />
              Approve
            </Button>
            <Button variant="outline" size="sm">
              <Edit className="w-4 h-4 mr-1" />
              Edit
            </Button>
          </div>
        </Card>
      )}

      {pendingNudges.length > 0 && (
        <>
          <h2 className="text-lg font-semibold text-foreground mb-4 mt-6">Pending Nudges</h2>
          {pendingNudges.map((nudge) => (
            <Card key={nudge.id} className="p-5 mb-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-foreground">{nudge.subscriberName}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {nudge.trigger.replace(/_/g, ' ')}
                  </p>
                </div>
                <Badge variant="secondary">Pending</Badge>
              </div>

              <div className="bg-muted/50 rounded p-3 mb-3 text-sm text-foreground">
                {nudge.messageDetailed}
              </div>

              <div className="flex gap-2">
                <Button size="sm">
                  <Check className="w-4 h-4 mr-1" />
                  Approve
                </Button>
                <Button variant="outline" size="sm">
                  <Edit className="w-4 h-4 mr-1" />
                  Edit
                </Button>
                <Button variant="outline" size="sm">
                  Dismiss
                </Button>
              </div>
            </Card>
          ))}
        </>
      )}

      {weeklySummary.approvedAtISO &&
        monthlyReview.approvedAtISO &&
        pendingNudges.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <p>All caught up! No pending approvals.</p>
          </div>
        )}
    </>
  );
}
