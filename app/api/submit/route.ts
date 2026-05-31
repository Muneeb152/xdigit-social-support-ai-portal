import { NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    await request.json();
  } catch {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  // Simulate processing delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return Response.json({ success: true });
}
