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

    // Check if user already has an investor account
    const existingInvestor = await db.investor.findUnique({
      where: { userId: session.user.id }
    });

    if (existingInvestor) {
      return NextResponse.json(
        { error: 'You already have an investor account' },
        { status: 400 }
      );
    }

    const data = await request.json();
    const {
      companyName,
      fullName,
      title,
      bio,
      website,
      linkedin,
      twitter,
      industries,
      stages,
      minInvestment,
      maxInvestment,
      geographicFocus,
      portfolioCompanies
    } = data;

    // Validate required fields
    if (!companyName || !fullName || !title || !bio || !industries || !stages) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Create investor application
    const investor = await db.investor.create({
      data: {
        userId: session.user.id,
        companyName,
        fullName,
        title,
        bio,
        website: website || null,
        linkedin: linkedin || null,
        twitter: twitter || null,
        industries: JSON.stringify(industries),
        stages: JSON.stringify(stages),
        minInvestment: minInvestment ? parseInt(minInvestment) : null,
        maxInvestment: maxInvestment ? parseInt(maxInvestment) : null,
        geographicFocus: geographicFocus ? JSON.stringify(geographicFocus) : null,
        portfolioCompanies: portfolioCompanies || null,
        status: 'PENDING'
      }
    });

    // TODO: Send notification to admin for approval

    return NextResponse.json({
      success: true,
      investor
    });
  } catch (error) {
    console.error('Investor application error:', error);
    return NextResponse.json(
      { error: 'Failed to submit application' },
      { status: 500 }
    );
  }
}
