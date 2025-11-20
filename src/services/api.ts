import axios from 'axios';

// We now point to our own Next.js API routes
const api = axios.create({
  baseURL: '/api',
});

export const uploadVideo = async (file: File) => {
  const formData = new FormData();
  formData.append('video', file);

  const response = await api.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const checkStatus = async (taskId: string) => {
  const response = await api.get(`/status`, {
    params: { remove_task_id: taskId }
  });
  return response.data;
};

export default api;
