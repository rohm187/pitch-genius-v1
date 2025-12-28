import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { prisma as db } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { 
      email, 
      phone, 
      firstName, 
      lastName, 
      companyName, 
      message, 
      source,
      captchaToken,
      utm 
    } = body;

    // Validate required fields
    if (!email || !captchaToken) {
      return NextResponse.json(
        { error: 'Email and captcha verification are required' },
        { status: 400 }
      );
    }

    // Verify reCAPTCHA
    const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY;
    if (recaptchaSecret) {
      const verifyUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${recaptchaSecret}&response=${captchaToken}`;
      const recaptchaResponse = await fetch(verifyUrl, { method: 'POST' });
      const recaptchaData = await recaptchaResponse.json();

      if (!recaptchaData.success) {
        return NextResponse.json(
          { error: 'Captcha verification failed' },
          { status: 400 }
        );
      }
    }

    // Get IP address and user agent
    const headersList = await headers();
    const ipAddress = headersList.get('x-forwarded-for') || 
                      headersList.get('x-real-ip') || 
                      'unknown';
    const userAgent = headersList.get('user-agent') || 'unknown';

    // Check for existing lead with same email
    const existingLead = await db.lead.findFirst({
      where: { email }
    });

    if (existingLead) {
      // Update existing lead
      const lead = await db.lead.update({
        where: { id: existingLead.id },
        data: {
          phone: phone || existingLead.phone,
          firstName: firstName || existingLead.firstName,
          lastName: lastName || existingLead.lastName,
          companyName: companyName || existingLead.companyName,
          message: message || existingLead.message,
          source: source || existingLead.source,
          utmSource: utm?.source || existingLead.utmSource,
          utmMedium: utm?.medium || existingLead.utmMedium,
          utmCampaign: utm?.campaign || existingLead.utmCampaign,
          utmContent: utm?.content || existingLead.utmContent,
          utmTerm: utm?.term || existingLead.utmTerm,
          updatedAt: new Date()
        }
      });

      return NextResponse.json({
        success: true,
        message: 'Thanks for your interest! We\'ve updated your information.',
        leadId: lead.id
      });
    }

    // Create new lead
    const lead = await db.lead.create({
      data: {
        email,
        phone: phone || null,
        firstName: firstName || null,
        lastName: lastName || null,
        companyName: companyName || null,
        message: message || null,
        source: source || 'OTHER',
        status: 'NEW',
        utmSource: utm?.source || null,
        utmMedium: utm?.medium || null,
        utmCampaign: utm?.campaign || null,
        utmContent: utm?.content || null,
        utmTerm: utm?.term || null,
        ipAddress,
        userAgent
      }
    });

    // TODO: Send notification to admin
    // TODO: Send thank you email to lead
    // TODO: Add to email marketing list

    return NextResponse.json({
      success: true,
      message: 'Thanks for your interest! We\'ll be in touch soon.',
      leadId: lead.id
    });
  } catch (error) {
    console.error('Lead submission error:', error);
    return NextResponse.json(
      { error: 'Failed to submit lead information' },
      { status: 500 }
    );
  }
}
