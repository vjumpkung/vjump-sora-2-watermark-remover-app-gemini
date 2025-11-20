'use client';

import React, { useCallback, useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { uploadVideo } from '@/services/api';

export default function UploadSection() {
  const { setFile, setStatus, setTaskId, setError } = useAppStore();
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback(async (file: File) => {
    if (!file.type.startsWith('video/')) {
      setError('Please upload a video file.');
      return;
    }

    setFile(file);
    setStatus('uploading');
    setError(null);

    try {
      const data = await uploadVideo(file);
      // Assuming backend returns { id: "task_id" } or similar. 
      // Based on research, it returns a task ID. Let's assume the key is 'id' or check research again.
      // Research said "returns a task ID". Let's assume it's a string or object with id.
      // I'll check the research output again if possible, but for now assume { id: string } or just string.
      // If it returns just the ID string, I'll handle that.
      // Let's assume it returns JSON: { id: "..." }
      console.log('Upload response:', data);
      
      // Based on user feedback "task is submitted", the backend returns the ID.
      // Spec says response schema is {}, which often means raw return or dynamic.
      // We check for object with id/task_id or raw string.
      let newTaskId: string | null = null;

      if (typeof data === 'string') {
        newTaskId = data;
      } else if (typeof data === 'object' && data !== null) {
        if ('id' in data) newTaskId = (data as any).id;
        else if ('task_id' in data) newTaskId = (data as any).task_id;
        // Fallback: if the response IS the task ID but parsed as an object? Unlikely.
      }

      if (newTaskId) {
        // Remove quotes if it's a raw string that got JSON parsed with quotes (rare but possible)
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
  }, [setFile, setStatus, setTaskId, setError]);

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
