/**
 * Chat Layout
 */

export default function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-[calc(100vh-120px)] flex bg-gray-50">
      {children}
    </div>
  );
}
