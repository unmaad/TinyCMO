'use client';

import type { GeneratedContent } from '@/types';

interface GeneratedContentProps {
  content: GeneratedContent;
}

export default function GeneratedContentDisplay({ content }: GeneratedContentProps) {
  return (
    <div>
      <h3 className="text-lg font-medium text-neutral-900 mb-4">Repurposed Content</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white shadow overflow-hidden rounded-lg">
          <div className="px-4 py-5 sm:p-6 bg-primary-50">
            <h4 className="text-sm font-medium text-primary-800 flex items-center gap-2">
              <span className="text-lg">📸</span>
              Instagram
            </h4>
          </div>
          <div className="px-4 py-5 sm:p-6 bg-white">
            <p className="text-sm text-neutral-600 whitespace-pre-line">{content.instagram}</p>
          </div>
        </div>

        <div className="bg-white shadow overflow-hidden rounded-lg">
          <div className="px-4 py-5 sm:p-6 bg-primary-50">
            <h4 className="text-sm font-medium text-primary-800 flex items-center gap-2">
              <span className="text-lg">👍</span>
              Facebook
            </h4>
          </div>
          <div className="px-4 py-5 sm:p-6 bg-white">
            <p className="text-sm text-neutral-600 whitespace-pre-line">{content.facebook}</p>
          </div>
        </div>

        <div className="bg-white shadow overflow-hidden rounded-lg">
          <div className="px-4 py-5 sm:p-6 bg-primary-50">
            <h4 className="text-sm font-medium text-primary-800 flex items-center gap-2">
              <span className="text-lg">✉️</span>
              Email
            </h4>
          </div>
          <div className="px-4 py-5 sm:p-6 bg-white">
            <p className="text-sm text-neutral-600 whitespace-pre-line">{content.email}</p>
          </div>
        </div>

        <div className="bg-white shadow overflow-hidden rounded-lg">
          <div className="px-4 py-5 sm:p-6 bg-primary-50">
            <h4 className="text-sm font-medium text-primary-800 flex items-center gap-2">
              <span className="text-lg">🐦</span>
              Twitter
            </h4>
          </div>
          <div className="px-4 py-5 sm:p-6 bg-white">
            <p className="text-sm text-neutral-600 whitespace-pre-line">{content.twitter}</p>
          </div>
        </div>
      </div>
    </div>
  );
}