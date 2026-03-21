import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    
    // Log for debugging (you can check these in your server logs)
    console.log('New Brief Download Request:', data);

    /**
     * TODO: Integrate with an email service like Resend or Nodemailer.
     * Example with Resend:
     * 
     * import { Resend } from 'resend';
     * const resend = new Resend(process.env.RESEND_API_KEY);
     * 
     * await resend.emails.send({
     *   from: 'Sunbridge Briefs <onboarding@resend.dev>',
     *   to: 'info@sunbridgeconsulting.com.ng',
     *   subject: `New Brief Submission - ${data.fullName}`,
     *   text: `
     *     Full Name: ${data.fullName}
     *     WhatsApp: ${data.whatsapp}
     *     Gender: ${data.gender}
     *     Location: ${data.location}
     *     Profession: ${data.profession}
     *     Age Bracket: ${data.ageBracket}
     *   `,
     * });
     */

    // For now, we simulate success so the UI doesn't break.
    // In production, you would plug in your email provider here.
    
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
