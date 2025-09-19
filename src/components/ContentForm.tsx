'use client';

import { useState } from 'react';
import type { GeneratedContent } from '@/types';
import GeneratedContentDisplay from './GeneratedContent';

interface ContentFormProps {
  generateContent: (message: string) => Promise<GeneratedContent | null>;
}

export default function ContentForm({ generateContent }: ContentFormProps) {
  const [coreMessage, setCoreMessage] = useState('');
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!coreMessage.trim()) return;
    
    setIsGenerating(true);
    const content = await generateContent(coreMessage);
    setGeneratedContent(content);
    setIsGenerating(false);
  };

  return (
    <>
      <div className="bg-white shadow overflow-hidden rounded-lg mb-8">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-neutral-900">Create Your Core Message</h3>
          <p className="mt-1 max-w-2xl text-sm text-neutral-500">Write once, publish everywhere</p>
          
          <div className="mt-6">
            <label htmlFor="coreMessage" className="block text-sm font-medium text-neutral-700">
              Your message
            </label>
            <div className="mt-1">
              <textarea
                id="coreMessage"
                name="coreMessage"
                rows={4}
                className="shadow-sm focus:ring-primary-500 focus:border-primary-500 block w-full sm:text-sm border-neutral-300 rounded-md"
                placeholder="Example: Our new summer menu launches this Friday with fresh, locally-sourced ingredients and exciting new flavors!"
                value={coreMessage}
                onChange={(e) => setCoreMessage(e.target.value)}
              />
            </div>
          </div>
          
          <div className="mt-6">
            <button
              type="button"
              onClick={handleGenerate}
              disabled={isGenerating || !coreMessage.trim()}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 transition-colors"
            >
              {isGenerating ? 'Generating...' : 'Repurpose Content'}
            </button>
          </div>
        </div>
      </div>

      {generatedContent && <GeneratedContentDisplay content={generatedContent} />}
    </>
  );
}