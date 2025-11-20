import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5344';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('video');

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Create a new FormData instance for the backend request
    const backendFormData = new FormData();
    backendFormData.append('video', file);

    const response = await axios.post(`${BACKEND_URL}/submit_remove_task`, backendFormData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return NextResponse.json(response.data);
  } catch (error: any) {
    console.error('Upload proxy error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to upload video' },
      { status: error.response?.status || 500 }
    );
  }
}
