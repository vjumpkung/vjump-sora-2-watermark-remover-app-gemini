'use client';

import React, { useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { checkStatus } from '@/services/api';

export default function ProcessingView() {
  const { taskId, progress, setProgress, setStatus, setResultUrl, setError } = useAppStore();

  useEffect(() => {
    if (!taskId) return;

    const poll = async () => {
      try {
        const data = await checkStatus(taskId);
        // Spec: { percentage: int, status: string, download_url: string | null }
        const currentProgress = data.percentage ?? 0;
        const status = data.status;
        const downloadUrl = data.download_url;
        
        setProgress(currentProgress);

        if (status === 'FINISHED' || (currentProgress >= 100 && downloadUrl)) {
          if (downloadUrl) {
            // If the URL is relative, prepend the base URL
            const fullUrl = downloadUrl.startsWith('http') 
              ? downloadUrl 
              : `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5344'}${downloadUrl}`;
            
            setResultUrl(fullUrl);
            setStatus('success');
          }
        } else if (status === 'ERROR') {
             setError('Processing failed on server.');
             setStatus('error');
        }
      } catch (err) {
        console.error('Polling error:', err);
        // Don't fail immediately on one poll error, but maybe after a few?
        // For now, let's just log. If it persists, user can refresh or we can add a timeout.
      }
    };

    const intervalId = setInterval(poll, 2000);
    
    // Initial poll
    poll();

    return () => clearInterval(intervalId);
  }, [taskId, setProgress, setStatus, setResultUrl, setError]);

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto p-6 text-center">
      <h2 className="text-2xl font-bold mb-6">Removing Watermark...</h2>
      <div className="w-full bg-base-300 rounded-full h-4 mb-4 overflow-hidden">
        <div 
          className="bg-primary h-4 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p className="text-lg font-mono">{Math.round(progress)}%</p>
      <p className="text-sm text-base-content/60 mt-2">Please wait, this might take a moment.</p>
    </div>
  );
}
