// components/ContentEngine.tsx
"use server"

import ContentForm from './ContentForm';

export default async function ContentEngine() {
  async function generateContent(message: string) {
    'use server';
    if (!message.trim()) return null;

    // Simulate an API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    return {
      instagram: `✨ Announcing our new summer menu! ☀️ Fresh, local, and full of flavor. Come taste the season! 🥗🍓 #SummerMenu #LocalEats #FreshFlavors\n\nOriginal message: ${message}`,
      facebook: `We're thrilled to launch our new summer menu this Friday! 🍉 Get ready for a taste of sunshine with our latest creations, all made with locally-sourced ingredients. Perfect for a meal with friends and family. See you there! #SummerVibes #NewMenu #FarmToTable\n\nOriginal message: ${message}`,
      email: `Subject: Taste the Sunshine: Our New Summer Menu is Here!\n\nHi team,\n\nGet ready to delight your customers! Our new summer menu, featuring fresh, locally-sourced ingredients and exciting new flavors, launches this Friday. It's the perfect way to celebrate the season.\n\nOriginal message: ${message}`,
      twitter: `Our new summer menu drops this Friday! ☀️ Fresh ingredients, big flavors. Don't miss out! #SummerMenu #NewFlavors\n\nOriginal message: ${message}`,
    };
  }

  return (
    <ContentForm generateContent={generateContent} />
  );
}