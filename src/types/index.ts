// types/index.ts
export interface Message {
  id: number;
  platform: 'facebook' | 'instagram' | 'google' | 'twitter';
  name: string;
  text: string;
  time: string;
  unread: boolean;
}

export interface DashboardData {
  totalTouchpoints: number;
  averageRating: number;
  responseRate: string;
  topPerformingMessage: string;
}

export interface GeneratedContent {
  instagram: string;
  facebook: string;
  email: string;
  twitter: string;
}