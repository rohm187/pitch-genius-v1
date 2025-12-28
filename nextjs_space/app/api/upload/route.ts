import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-options';
import { prisma } from '@/lib/db';
import { uploadFile } from '@/lib/s3';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userId = (session.user as any)?.id;

    // Check subscription and usage limits
    const subscription = await prisma.subscription.findFirst({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });

    if (!subscription || subscription.tier === 'FREE') {
      return NextResponse.json(
        { error: 'Please upgrade to a paid plan to upload pitch decks' },
        { status: 403 }
      );
    }

    // Check usage limit (except for PREMIUM which is unlimited)
    if (
      subscription.tier !== 'PREMIUM' &&
      subscription.analysesUsedThisMonth >= subscription.monthlyAnalysisLimit
    ) {
      return NextResponse.json(
        { error: 'Monthly analysis limit reached. Please upgrade your plan.' },
        { status: 403 }
      );
    }

    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Validate file type
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.presentationml.presentation'];
    if (!validTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Invalid file type. Only PDF and PPTX are supported.' },
        { status: 400 }
      );
    }

    // Validate file size (20MB)
    if (file.size > 20 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'File size exceeds 20MB limit' },
        { status: 400 }
      );
    }

    // Convert to buffer and upload to S3
    const buffer = Buffer.from(await file.arrayBuffer());
    const cloud_storage_path = await uploadFile(buffer, file.name);

    // Create pitch deck record
    const pitchDeck = await prisma.pitchDeck.create({
      data: {
        userId,
        fileName: file.name,
        fileType: file.type,
        fileSize: file.size,
        cloud_storage_path,
      },
    });

    return NextResponse.json({ pitchDeckId: pitchDeck.id });
  } catch (error: any) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: error?.message || 'Upload failed' },
      { status: 500 }
    );
  }
}