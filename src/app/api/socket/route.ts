import { NextResponse } from 'next/server';
import { initSocketServer } from '@/lib/websocket/server';
import { requireClerkUserId } from '@/lib/authz';

export async function GET(request: Request) {
  try {
    const authResult = await requireClerkUserId();
    if ('error' in authResult) {
      return authResult.error;
    }

    // @ts-expect-error - NextJS doesn't expose the raw request object type
    initSocketServer(request);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error initializing socket server:', error);
    return NextResponse.json(
      { error: 'Failed to initialize socket server' },
      { status: 500 }
    );
  }
} 