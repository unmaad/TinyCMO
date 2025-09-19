// components/InboxList.tsx
import { Message } from '@/types';

interface InboxListProps {
  messages: Message[];
}

export default function InboxList({ messages }: InboxListProps) {
  return (
    <div className="bg-white shadow overflow-hidden rounded-md">
      <ul className="divide-y divide-gray-200">
        {messages.map((message) => (
          <li key={message.id} className="px-6 py-5 hover:bg-gray-50 cursor-pointer">
            <div className="flex items-center">
              <div className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center ${
                message.platform === 'facebook' ? 'bg-blue-100' : 
                message.platform === 'instagram' ? 'bg-pink-100' : 'bg-red-100'
              }`}>
                <span className={`font-medium ${
                  message.platform === 'facebook' ? 'text-blue-800' : 
                  message.platform === 'instagram' ? 'text-pink-800' : 'text-red-800'
                }`}>
                  {message.platform.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="ml-4 flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-gray-900">{message.name}</h3>
                  <p className="text-sm text-gray-500">{message.time}</p>
                </div>
                <p className="mt-1 text-sm text-gray-600">{message.text}</p>
              </div>
              {message.unread && (
                <div className="ml-4 self-start flex-shrink-0">
                  <span className="inline-block h-2 w-2 rounded-full bg-indigo-600"></span>
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}