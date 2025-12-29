'use client';

import React from 'react';
import UploadSection from '@/components/UploadSection';
import ProcessingView from '@/components/ProcessingView';
import ResultView from '@/components/ResultView';
import { useAppStore } from '@/store/useAppStore';

export default function Home() {
  const { status, error, setError } = useAppStore();

  return (
    <main className="min-h-screen bg-gradient-to-br from-base-100 to-base-200 flex flex-col items-center py-12 px-4">
      <header className="mb-12 text-center">
        <h1 className="text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-4">
          Sora 2 Watermark Remover
        </h1>
        <p className="text-xl text-base-content/70">
          Clean your AI-generated videos instantly.
        </p>
      </header>

      <div className="w-full max-w-5xl bg-base-100/50 backdrop-blur-lg rounded-3xl shadow-xl border border-base-200 p-8 min-h-[400px] flex flex-col justify-center">
        {(status === 'idle' || status === 'ready') && <UploadSection />}
        {(status === 'uploading' || status === 'processing') && <ProcessingView />}
        {status === 'success' && <ResultView />}
        {status === 'error' && (
          <dialog className="modal modal-open">
            <div className="modal-box">
              <h3 className="font-bold text-lg text-error">Error!</h3>
              <p className="py-4">{error || 'Something went wrong.'}</p>
              <div className="modal-action">
                <button className="btn" onClick={() => setError(null)}>Close</button>
              </div>
            </div>
          </dialog>
        )}
      </div>

      <footer className="mt-12 text-base-content/40 text-sm">
        Powered by SoraWatermarkCleaner
      </footer>
    </main>
  );
}
