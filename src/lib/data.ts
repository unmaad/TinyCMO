// lib/data.ts
import { Message, DashboardData, GeneratedContent } from '@/types';

export const messages: Message[] = [
  { id: 1, platform: 'facebook', name: 'Sarah Johnson', text: 'Do you have gluten-free options?', time: '2 hours ago', unread: true },
  { id: 2, platform: 'instagram', name: 'Mike Thompson', text: 'Loved the coffee! Will be back soon.', time: '5 hours ago', unread: true },
  { id: 3, platform: 'google', name: 'Lisa Reynolds', text: 'What are your weekend hours?', time: '1 day ago', unread: false },
  { id: 4, platform: 'facebook', name: 'David Kim', text: 'Is there parking available?', time: '2 days ago', unread: false },
];

export const dashboardData: DashboardData = {
  totalTouchpoints: 147,
  averageRating: 4.8,
  responseRate: '87%',
  topPerformingMessage: 'New Summer Menu Launch'
};

export const generateContent = async (coreMessage: string): Promise<GeneratedContent | null> => {
  if (!coreMessage.trim()) return null;
  
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  return {
    instagram: `🌟 New Summer Menu is here! 🌟\n\n${coreMessage}\n\nGet 20% off this week only! ☀️\n\n#summermenu #foodie #specialoffer`,
    facebook: `We're excited to announce our new Summer Menu! ${coreMessage}\n\nCome try our delicious new offerings and enjoy 20% off all week long!`,
    email: `Subject: Our New Summer Menu is Here!\n\nDear valued customer,\n\nWe're thrilled to announce that our new Summer Menu has launched! ${coreMessage}\n\nAs a thank you for your loyalty, we're offering 20% off all week for our email subscribers.\n\nWe look forward to serving you!\n\nBest regards,\nThe Team`,
    twitter: `☀️ Beat the heat! Our new summer menu is here. ${coreMessage.substring(0, 60)}...\n\n#summer #newmenu #food`
  };
};