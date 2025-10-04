import { MessageCircle } from 'lucide-react';

export default function MessagesPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <MessageCircle className="w-16 h-16 text-muted-foreground mb-4" />
      <h1 className="text-2xl font-bold text-foreground mb-2">Messages</h1>
      <p className="text-muted-foreground max-w-sm">
        Connect with your counselor and view care team messages. Coming soon!
      </p>
    </div>
  );
}
