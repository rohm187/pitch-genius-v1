import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-options';
import { prisma } from '@/lib/db';
import { DashboardClient } from './_components/dashboard-client';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect('/login');
  }

  const userId = (session.user as any)?.id;

  // Fetch user data with subscription and pitch decks
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      subscriptions: {
        orderBy: { createdAt: 'desc' },
        take: 1,
      },
      pitchDecks: {
        include: {
          analysis: true,
        },
        orderBy: { uploadedAt: 'desc' },
      },
    },
  });

  if (!user) {
    redirect('/login');
  }

  const subscription = user.subscriptions?.[0] || null;
  const pitchDecks = user.pitchDecks || [];

  return (
    <DashboardClient
      user={{
        id: user.id,
        email: user.email || '',
        name: user.name || '',
      }}
      subscription={subscription ? {
        id: subscription.id,
        tier: subscription.tier,
        status: subscription.status,
        analysesUsedThisMonth: subscription.analysesUsedThisMonth,
        monthlyAnalysisLimit: subscription.monthlyAnalysisLimit,
        currentPeriodEnd: subscription.currentPeriodEnd?.toISOString() || null,
      } : null}
      pitchDecks={pitchDecks.map((deck) => ({
        id: deck.id,
        fileName: deck.fileName,
        uploadedAt: deck.uploadedAt.toISOString(),
        overallScore: deck.analysis?.overallScore || null,
      }))}
    />
  );
}