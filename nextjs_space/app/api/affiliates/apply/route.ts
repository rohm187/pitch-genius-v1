import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-options';
import { prisma } from '@/lib/db';

function generateReferralCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: { affiliate: true },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Check if user already has an affiliate account
    if (user.affiliate) {
      return NextResponse.json(
        { error: 'You already have an affiliate account' },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { fullName, email, website, socialMedia, audience, promotionMethod, paypalEmail } = body;

    // Validate required fields
    if (!fullName || !email || !audience || !promotionMethod || !paypalEmail) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Generate unique referral code
    let referralCode = generateReferralCode();
    let isUnique = false;
    
    while (!isUnique) {
      const existing = await prisma.affiliate.findUnique({
        where: { referralCode },
      });
      
      if (!existing) {
        isUnique = true;
      } else {
        referralCode = generateReferralCode();
      }
    }

    // Create affiliate account with PENDING status
    const affiliate = await prisma.affiliate.create({
      data: {
        userId: user.id,
        referralCode,
        status: 'PENDING',
        paypalEmail,
        bankDetails: JSON.stringify({
          fullName,
          contactEmail: email,
          website,
          socialMedia,
          audience,
          promotionMethod,
        }),
      },
    });

    // In a production system, you'd send an email notification to admins here
    // await sendAdminNotification(affiliate);

    return NextResponse.json({
      success: true,
      affiliate: {
        id: affiliate.id,
        referralCode: affiliate.referralCode,
        status: affiliate.status,
      },
    });
  } catch (error: any) {
    console.error('Affiliate application error:', error);
    return NextResponse.json(
      { error: 'Failed to submit application' },
      { status: 500 }
    );
  }
}
