import { create } from 'zustand';

interface AppState {
  file: File | null;
  taskId: string | null;
  status: 'idle' | 'ready' | 'uploading' | 'processing' | 'success' | 'error' | 'UPLOADING' | 'PROCESSING' | 'FINISHED' | 'ERROR';
  progress: number;
  resultUrl: string | null;
  error: string | null;
  
  setFile: (file: File | null) => void;
  setTaskId: (taskId: string | null) => void;
  setStatus: (status: AppState['status']) => void;
  setProgress: (progress: number) => void;
  setResultUrl: (url: string | null) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  file: null,
  taskId: null,
  status: 'idle',
  progress: 0,
  resultUrl: null,
  error: null,

  setFile: (file) => set({ file }),
  setTaskId: (taskId) => set({ taskId }),
  setStatus: (status) => set({ status }),
  setProgress: (progress) => set({ progress }),
  setResultUrl: (resultUrl) => set({ resultUrl }),
  setError: (error) => set({ error }),
  reset: () => set({
    file: null,
    taskId: null,
    status: 'idle',
    progress: 0,
    resultUrl: null,
    error: null
  }),
}));
