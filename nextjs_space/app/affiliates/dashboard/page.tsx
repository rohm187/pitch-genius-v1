import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-options';
import { prisma } from '@/lib/db';
import { AffiliateDashboardClient } from './_components/dashboard-client';

export const metadata = {
  title: 'Affiliate Dashboard - Pitch Deck Capital',
  description: 'Track your affiliate earnings and referrals',
};

export default async function AffiliateDashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    redirect('/login?callbackUrl=/affiliates/dashboard');
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: {
      affiliate: {
        include: {
          referrals: {
            include: {
              referredUser: {
                select: {
                  email: true,
                  createdAt: true,
                },
              },
            },
            orderBy: { referredAt: 'desc' },
          },
        },
      },
    },
  });

  if (!user) {
    redirect('/login');
  }

  if (!user.affiliate) {
    redirect('/affiliates/apply');
  }

  return <AffiliateDashboardClient affiliate={user.affiliate} />;
}
