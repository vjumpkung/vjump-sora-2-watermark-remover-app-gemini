import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5344';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const taskId = searchParams.get('remove_task_id');

    if (!taskId) {
      return NextResponse.json({ error: 'Task ID is required' }, { status: 400 });
    }

    const response = await axios.get(`${BACKEND_URL}/get_results`, {
      params: { remove_task_id: taskId },
    });

    return NextResponse.json(response.data);
  } catch (error: any) {
    console.error('Status proxy error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to check status' },
      { status: error.response?.status || 500 }
    );
  }
}
