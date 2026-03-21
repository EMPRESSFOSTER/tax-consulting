import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    
    // Log for debugging (you can check these in your server logs)
    console.log('New Brief Download Request:', data);

    return NextResponse.json({ 
      success: true, 
      message: 'Submission logged successfully' 
    }, { status: 200 });

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ 
      error: 'Failed to process submission' 
    }, { status: 500 });
  }
}
