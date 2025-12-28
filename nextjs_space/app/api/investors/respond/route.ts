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

    // Verify user is an investor
    const investor = await db.investor.findUnique({
      where: { userId: session.user.id }
    });

    if (!investor || investor.status !== 'ACTIVE') {
      return NextResponse.json(
        { error: 'Only active investors can respond to introduction requests' },
        { status: 403 }
      );
    }

    const data = await request.json();
    const { introductionId, action, response } = data;

    if (!introductionId || !action || !['accept', 'decline'].includes(action)) {
      return NextResponse.json(
        { error: 'Invalid request' },
        { status: 400 }
      );
    }

    // Get introduction request
    const introduction = await db.investorIntroduction.findUnique({
      where: { id: introductionId },
      include: {
        user: {
          select: {
            email: true,
            firstName: true
          }
        }
      }
    });

    if (!introduction || introduction.investorId !== investor.id) {
      return NextResponse.json(
        { error: 'Introduction not found' },
        { status: 404 }
      );
    }

    if (introduction.status !== 'PENDING') {
      return NextResponse.json(
        { error: 'This introduction has already been responded to' },
        { status: 400 }
      );
    }

    // Update introduction
    const newStatus = action === 'accept' ? 'ACCEPTED' : 'DECLINED';
    const updatedIntroduction = await db.investorIntroduction.update({
      where: { id: introductionId },
      data: {
        status: newStatus,
        investorResponse: response || null,
        respondedAt: new Date()
      }
    });

    // Update investor stats
    if (action === 'accept') {
      await db.investor.update({
        where: { id: investor.id },
        data: {
          acceptedIntroductions: { increment: 1 }
        }
      });
    }

    // Calculate response rate
    const allIntroductions = await db.investorIntroduction.count({
      where: { investorId: investor.id }
    });

    const respondedIntroductions = await db.investorIntroduction.count({
      where: {
        investorId: investor.id,
        status: { in: ['ACCEPTED', 'DECLINED'] }
      }
    });

    const responseRate = allIntroductions > 0 
      ? Math.round((respondedIntroductions / allIntroductions) * 100) 
      : 0;

    await db.investor.update({
      where: { id: investor.id },
      data: { responseRate }
    });

    // TODO: Send email notification to user about the response

    return NextResponse.json({
      success: true,
      introduction: updatedIntroduction
    });
  } catch (error) {
    console.error('Respond to introduction error:', error);
    return NextResponse.json(
      { error: 'Failed to process response' },
      { status: 500 }
    );
  }
}
