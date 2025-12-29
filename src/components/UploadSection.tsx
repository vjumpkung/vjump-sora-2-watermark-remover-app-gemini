'use client';

import React, { useCallback, useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { uploadVideo } from '@/services/api';

export default function UploadSection() {
  const { file, setFile, setStatus, setTaskId, setError, reset } = useAppStore();
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith('video/')) {
      setError('Please upload a video file.');
      return;
    }

    setFile(file);
    setStatus('ready');
    setError(null);
  }, [setFile, setStatus, setError]);

  const handleStartProcess = async () => {
    if (!file) return;

    setStatus('uploading');
    setError(null);

    try {
      const data = await uploadVideo(file);
      console.log('Upload response:', data);
      
      let newTaskId: string | null = null;

      if (typeof data === 'string') {
        newTaskId = data;
      } else if (typeof data === 'object' && data !== null) {
        if ('id' in data) newTaskId = (data as any).id;
        else if ('task_id' in data) newTaskId = (data as any).task_id;
      }

      if (newTaskId) {
        newTaskId = newTaskId.replace(/^"|"$/g, '');
        setTaskId(newTaskId);
        setStatus('processing');
      } else {
        console.error('Could not parse task ID from:', data);
        throw new Error('Invalid response from server');
      }
    } catch (err) {
      console.error(err);
      setError('Failed to upload video. Please try again.');
      setStatus('error');
    }
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const useAppStoreStatus = useAppStore(state => state.status);

  if (useAppStoreStatus === 'ready' && file) {
    return (
      <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto p-6 animate-in fade-in zoom-in duration-300">
        <div className="w-full bg-base-200 rounded-3xl p-8 flex flex-col items-center border border-primary/20 shadow-inner">
          <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-primary">
              <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold mb-1">Video Ready!</h3>
          <p className="text-base-content/60 mb-8">{file.name}</p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full">
            <button 
              onClick={handleStartProcess}
              className="btn btn-primary btn-lg flex-1 rounded-2xl shadow-lg hover:shadow-primary/20 transition-all"
            >
              Remove Watermark!
            </button>
            <button 
              onClick={() => reset()}
              className="btn btn-ghost btn-lg flex-1 rounded-2xl"
            >
              Upload other video
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto p-6">
      <div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={`
          w-full h-64 border-4 border-dashed rounded-3xl flex flex-col items-center justify-center cursor-pointer transition-all duration-300
          ${isDragging ? 'border-primary bg-primary/10 scale-105' : 'border-base-300 hover:border-primary hover:bg-base-200'}
        `}
      >
        <input
          type="file"
          accept="video/*"
          className="hidden"
          id="video-upload"
          onChange={onInputChange}
        />
        <label htmlFor="video-upload" className="cursor-pointer flex flex-col items-center">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 mb-4 text-primary">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
          </svg>
          <span className="text-xl font-bold text-base-content">
            {isDragging ? 'Drop it here!' : 'Upload Sora 2 Video'}
          </span>
          <span className="text-sm text-base-content/60 mt-2">
            Drag & drop or click to browse
          </span>
        </label>
      </div>
    </div>
  );
}
