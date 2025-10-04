'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Check, MessageSquare, Clock, AlertTriangle, FileText } from 'lucide-react';

interface ActionBarProps {
  onAcknowledge: () => void;
  onMessage: (note: string) => void;
  onSimplifiedPlan: (note: string) => void;
  onScheduleFollowup: (dateISO: string, note: string) => void;
  onEscalate: (note: string) => void;
  onResolve: (note: string) => void;
}

export function ActionBar({
  onAcknowledge,
  onMessage,
  onSimplifiedPlan,
  onScheduleFollowup,
  onEscalate,
  onResolve,
}: ActionBarProps) {
  const [messageOpen, setMessageOpen] = useState(false);
  const [simplifiedOpen, setSimplifiedOpen] = useState(false);
  const [followupOpen, setFollowupOpen] = useState(false);
  const [escalateOpen, setEscalateOpen] = useState(false);
  const [resolveOpen, setResolveOpen] = useState(false);

  const [messageText, setMessageText] = useState('');
  const [simplifiedNote, setSimplifiedNote] = useState('');
  const [followupDate, setFollowupDate] = useState('');
  const [followupNote, setFollowupNote] = useState('');
  const [escalateNote, setEscalateNote] = useState('');
  const [resolveNote, setResolveNote] = useState('');

  const handleMessage = () => {
    if (messageText.trim()) {
      onMessage(messageText);
      setMessageText('');
      setMessageOpen(false);
    }
  };

  const handleSimplified = () => {
    onSimplifiedPlan(simplifiedNote);
    setSimplifiedNote('');
    setSimplifiedOpen(false);
  };

  const handleFollowup = () => {
    if (followupDate) {
      onScheduleFollowup(followupDate, followupNote);
      setFollowupDate('');
      setFollowupNote('');
      setFollowupOpen(false);
    }
  };

  const handleEscalate = () => {
    if (escalateNote.trim()) {
      onEscalate(escalateNote);
      setEscalateNote('');
      setEscalateOpen(false);
    }
  };

  const handleResolve = () => {
    if (resolveNote.trim()) {
      onResolve(resolveNote);
      setResolveNote('');
      setResolveOpen(false);
    }
  };

  return (
    <>
      <div className="bg-white border-t border-gray-200 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={onAcknowledge}>
              <Check className="w-4 h-4 mr-2" />
              Acknowledge
            </Button>
            <Button variant="outline" size="sm" onClick={() => setMessageOpen(true)}>
              <MessageSquare className="w-4 h-4 mr-2" />
              Send Message
            </Button>
            <Button variant="outline" size="sm" onClick={() => setSimplifiedOpen(true)}>
              <FileText className="w-4 h-4 mr-2" />
              Simplified Plan
            </Button>
            <Button variant="outline" size="sm" onClick={() => setFollowupOpen(true)}>
              <Clock className="w-4 h-4 mr-2" />
              Schedule Follow-up
            </Button>
            <Button variant="outline" size="sm" onClick={() => setEscalateOpen(true)}>
              <AlertTriangle className="w-4 h-4 mr-2" />
              Escalate
            </Button>
            <Button variant="default" size="sm" onClick={() => setResolveOpen(true)}>
              Resolve
            </Button>
          </div>
        </div>
      </div>

      {/* Message Dialog */}
      <Dialog open={messageOpen} onOpenChange={setMessageOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Send Supportive Message</DialogTitle>
            <DialogDescription>Draft a message to send to the subscriber.</DialogDescription>
          </DialogHeader>
          <Textarea
            placeholder="Type your message..."
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            rows={4}
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setMessageOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleMessage}>Send</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Simplified Plan Dialog */}
      <Dialog open={simplifiedOpen} onOpenChange={setSimplifiedOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Activate Simplified Plan (48h)</DialogTitle>
            <DialogDescription>
              Activate a simplified protocol for 48 hours to help during a flare.
            </DialogDescription>
          </DialogHeader>
          <Textarea
            placeholder="Optional note..."
            value={simplifiedNote}
            onChange={(e) => setSimplifiedNote(e.target.value)}
            rows={3}
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setSimplifiedOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSimplified}>Activate</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Follow-up Dialog */}
      <Dialog open={followupOpen} onOpenChange={setFollowupOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Schedule Follow-up</DialogTitle>
            <DialogDescription>Choose a date and time to follow up with the subscriber.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Date & Time</label>
              <Input
                type="datetime-local"
                value={followupDate}
                onChange={(e) => setFollowupDate(e.target.value)}
              />
            </div>
            <Textarea
              placeholder="Optional note..."
              value={followupNote}
              onChange={(e) => setFollowupNote(e.target.value)}
              rows={2}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setFollowupOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleFollowup}>Schedule</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Escalate Dialog */}
      <Dialog open={escalateOpen} onOpenChange={setEscalateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Escalate to Analyst</DialogTitle>
            <DialogDescription>Escalate this alert to an analyst for further review.</DialogDescription>
          </DialogHeader>
          <Textarea
            placeholder="Reason for escalation..."
            value={escalateNote}
            onChange={(e) => setEscalateNote(e.target.value)}
            rows={4}
            required
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setEscalateOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEscalate}>Escalate</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Resolve Dialog */}
      <Dialog open={resolveOpen} onOpenChange={setResolveOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Resolve Alert</DialogTitle>
            <DialogDescription>Add a note explaining the resolution.</DialogDescription>
          </DialogHeader>
          <Textarea
            placeholder="Resolution note (required)..."
            value={resolveNote}
            onChange={(e) => setResolveNote(e.target.value)}
            rows={4}
            required
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setResolveOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleResolve}>Resolve</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
