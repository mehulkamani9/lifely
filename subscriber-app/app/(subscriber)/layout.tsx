import { BottomNav } from "@/components/BottomNav";

export default function SubscriberLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <BottomNav />
    </>
  );
}
