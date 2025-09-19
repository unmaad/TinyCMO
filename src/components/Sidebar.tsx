// components/Sidebar.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SidebarProps {
  unreadCount: number;
}

export default function Sidebar({ unreadCount }: SidebarProps) {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <div className="w-64 min-h-screen bg-white border-l border-neutral-200 flex flex-col">
      <nav className="flex-grow p-4 space-y-2">
        <Link
          href="/dashboard"
          className={`flex items-center gap-3 w-full px-3 py-2 text-sm font-medium rounded-md transition-colors ${
            isActive('/dashboard') ? 'bg-primary-100 text-primary-700' : 'text-neutral-600 hover:bg-neutral-50'
          }`}
        >
          <span className="text-xl w-6 text-center">📊</span>
          Dashboard
        </Link>
        <Link
          href="/inbox"
          className={`flex items-center gap-3 w-full px-3 py-2 text-sm font-medium rounded-md transition-colors ${
            isActive('/inbox') ? 'bg-primary-100 text-primary-700' : 'text-neutral-600 hover:bg-neutral-50'
          }`}
        >
          <span className="text-xl w-6 text-center">📥</span>
          Unified Inbox
          <span className="ml-auto bg-primary-100 text-primary-700 text-xs font-semibold px-2 py-0.5 rounded-full">
            {unreadCount}
          </span>
        </Link>
        <Link
          href="/content"
          className={`flex items-center gap-3 w-full px-3 py-2 text-sm font-medium rounded-md transition-colors ${
            isActive('/content') ? 'bg-primary-100 text-primary-700' : 'text-neutral-600 hover:bg-neutral-50'
          }`}
        >
          <span className="text-xl w-6 text-center">🚀</span>
          Content Engine
        </Link>
      </nav>
    </div>
  );
}