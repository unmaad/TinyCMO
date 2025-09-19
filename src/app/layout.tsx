// app/layout.tsx
import './globals.css';
import { ReactNode } from 'react';
import { Inter } from 'next/font/google';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import { messages } from '@/lib/data';

export const metadata = {
  title: 'UnityCMO - Marketing Simplified',
  description: 'All your customer messages in one place',
};

interface RootLayoutProps {
  children: ReactNode;
}

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }: RootLayoutProps) {
  const unreadCount = messages.filter(msg => msg.unread).length;

  return (
    <html lang="en">
      <body className={`${inter.className} bg-neutral-50 text-neutral-800`}>
        <Header />
        <div className="flex min-h-screen">
          <div className="flex-1">
            <main className="p-8">
              {children}
            </main>
          </div>
          <Sidebar unreadCount={unreadCount} />
        </div>
      </body>
    </html>
  );
}