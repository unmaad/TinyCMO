// app/content/page.tsx

import ContentEngine from '@/components/ContentEngine';
import { messages } from '@/lib/data';

export default function ContentPage() {
  const unreadCount = messages.filter(msg => msg.unread).length;

  return (
<>
          <h1 className="text-2xl font-bold text-neutral-900 mb-6">AI Content Engine</h1>
          <div className="w-full">
            <ContentEngine />
          </div>
</>
  );
}