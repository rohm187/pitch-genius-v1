import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-options';
import { prisma as db } from '@/lib/db';
import InvestorDashboardClient from './_components/dashboard-client';

export const metadata = {
  title: 'Investor Dashboard | Pitch Deck Capital',
  description: 'Manage your investor profile and introduction requests'
};

export default async function InvestorDashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    redirect('/login?callbackUrl=/investors/dashboard');
  }

  // Get investor data
  const investor = await db.investor.findUnique({
    where: { userId: session.user.id },
    include: {
      introductions: {
        include: {
          user: {
            select: {
              email: true,
              firstName: true,
              lastName: true
            }
          }
        },
        orderBy: {
          requestedAt: 'desc'
        }
      }
    }
  });

  if (!investor) {
    redirect('/investors/apply');
  }

  return <InvestorDashboardClient investor={investor} />;
}
