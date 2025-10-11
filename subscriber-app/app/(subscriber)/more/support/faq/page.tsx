'use client';

import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';

export default function FAQPage() {
  return (
    <div className="space-y-6 pb-24">
      <header className="flex items-center gap-3">
        <Link href={ROUTES.MORE}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Help & FAQs</h1>
          <p className="text-sm text-muted-foreground">
            Common questions answered
          </p>
        </div>
      </header>

      <div className="space-y-4">
        <FAQItem
          question="How do I log a missed dose?"
          answer="Go to Dashboard and find the missed item. Tap the ✖ Skip button and select a reason."
        />
        <FAQItem
          question="What is HMS (Healing Momentum Score)?"
          answer="HMS combines your dose adherence, meal patterns, and lifestyle logs to show your overall healing progress on a 0-100 scale."
        />
        <FAQItem
          question="How is FAS calculated?"
          answer="Food Adherence Score (FAS) is calculated from your meal logging consistency, plate quality (light/balanced/heavy), timing, and hydration."
        />
        <FAQItem
          question="Can I change my protocol myself?"
          answer="No, protocol changes must be approved by your counselor. Message them if you feel adjustments are needed."
        />
      </div>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="bg-card rounded-lg p-4 shadow-sm">
      <h3 className="font-semibold mb-2">{question}</h3>
      <p className="text-sm text-muted-foreground">{answer}</p>
    </div>
  );
}
