import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-options';
import { prisma as db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.email) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Check if user has premium subscription
    const subscription = await db.subscription.findFirst({
      where: { userId: session.user.id }
    });

    if (subscription?.tier !== 'PREMIUM') {
      return NextResponse.json(
        { error: 'Premium subscription required for investor introductions' },
        { status: 403 }
      );
    }

    const data = await request.json();
    const { investorId, pitchDeckId, message } = data;

    if (!investorId || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Verify investor exists and is active
    const investor = await db.investor.findUnique({
      where: { id: investorId }
    });

    if (!investor || investor.status !== 'ACTIVE') {
      return NextResponse.json(
        { error: 'Investor not found or not accepting introductions' },
        { status: 404 }
      );
    }

    // Check for existing pending introduction to this investor
    const existingIntro = await db.investorIntroduction.findFirst({
      where: {
        userId: session.user.id,
        investorId: investorId,
        status: { in: ['PENDING', 'ACCEPTED'] }
      }
    });

    if (existingIntro) {
      return NextResponse.json(
        { error: 'You already have a pending introduction request with this investor' },
        { status: 400 }
      );
    }

    // Create introduction request
    const introduction = await db.investorIntroduction.create({
      data: {
        userId: session.user.id,
        investorId,
        pitchDeckId: pitchDeckId || null,
        userMessage: message,
        status: 'PENDING'
      },
      include: {
        investor: {
          select: {
            fullName: true,
            companyName: true
          }
        }
      }
    });

    // Update investor's total introductions
    await db.investor.update({
      where: { id: investorId },
      data: {
        totalIntroductions: { increment: 1 }
      }
    });

    // TODO: Send email notification to investor
    // TODO: Send confirmation email to user

    return NextResponse.json({
      success: true,
      introduction
    });
  } catch (error) {
    console.error('Introduction request error:', error);
    return NextResponse.json(
      { error: 'Failed to submit introduction request' },
      { status: 500 }
    );
  }
}
