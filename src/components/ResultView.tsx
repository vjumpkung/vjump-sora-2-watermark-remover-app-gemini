'use client';

import React from 'react';
import { useAppStore } from '@/store/useAppStore';

export default function ResultView() {
  const { resultUrl, reset } = useAppStore();

  if (!resultUrl) return null;

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-4xl mx-auto p-6 animate-in fade-in zoom-in duration-500">
      <div className="w-full aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl mb-8 relative group">
        <video 
          src={resultUrl} 
          controls 
          className="w-full h-full object-contain"
          autoPlay
          loop
        />
      </div>

      <div className="flex gap-4">
        <a 
          href={resultUrl} 
          download="sora-cleaned.mp4"
          className="btn btn-primary btn-lg shadow-lg hover:scale-105 transition-transform"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 mr-2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M12 9.75V19.5m0 0L7.5 15m4.5 4.5 4.5-4.5M12 3v13.5" />
          </svg>
          Download Video
        </a>
        <button 
          onClick={reset}
          className="btn btn-outline btn-lg hover:scale-105 transition-transform"
        >
          Remove Another
        </button>
      </div>
    </div>
  );
}
