// app/inbox/page.tsx

import InboxList from '@/components/InboxList';
import { messages } from '@/lib/data';

export default function InboxPage() {
  const unreadCount = messages.filter(msg => msg.unread).length;

  return (
    <>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-neutral-900">Unified Inbox</h2>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search messages..."
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
              </div>
            </div>

            <InboxList messages={messages} />
      </>
  );
}