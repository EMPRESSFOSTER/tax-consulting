import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    
    // Log for debugging
    console.log('New Consultation Request:', data);

    /**
     * TODO: Integrate with an email service like Resend or Nodemailer.
     */
    
    return NextResponse.json({ 
      success: true, 
      message: 'Consultation request received' 
    }, { status: 200 });

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ 
      error: 'Failed to process request' 
    }, { status: 500 });
  }
}
