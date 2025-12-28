import { Suspense } from 'react';
import Link from 'next/link';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-options';
import { prisma as db } from '@/lib/db';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, TrendingUp, Globe, Linkedin, Twitter, ArrowRight, Lock, CheckCircle } from 'lucide-react';

export const metadata = {
  title: 'Investor Network | Pitch Deck Capital',
  description: 'Connect with angel investors and VCs ready to fund your startup'
};

async function getInvestors() {
  const investors = await db.investor.findMany({
    where: { status: 'ACTIVE' },
    include: {
      user: {
        select: {
          email: true
        }
      }
    },
    orderBy: {
      responseRate: 'desc'
    }
  });

  return investors;
}

async function getUserSubscription(userId: string | undefined) {
  if (!userId) return null;
  
  return await db.subscription.findFirst({
    where: { userId }
  });
}

function InvestorCard({ investor, canRequestIntro }: { investor: any; canRequestIntro: boolean }) {
  const industries = JSON.parse(investor.industries || '[]');
  const stages = JSON.parse(investor.stages || '[]');
  const geoFocus = investor.geographicFocus ? JSON.parse(investor.geographicFocus) : [];

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-xl mb-1">{investor.fullName}</CardTitle>
            <p className="text-sm text-gray-600 mb-1">{investor.title}</p>
            <p className="text-sm font-semibold text-blue-600">{investor.companyName}</p>
          </div>
          {investor.logoUrl && (
            <img 
              src={investor.logoUrl} 
              alt={investor.companyName}
              className="w-16 h-16 object-contain rounded"
            />
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-gray-700 line-clamp-3">{investor.bio}</p>

        {/* Investment Range */}
        {(investor.minInvestment || investor.maxInvestment) && (
          <div className="flex items-center gap-2 text-sm">
            <TrendingUp className="h-4 w-4 text-green-600" />
            <span className="font-medium">Investment Range:</span>
            <span className="text-gray-600">
              {investor.minInvestment ? `$${(investor.minInvestment / 1000)}K` : '?'} - 
              {investor.maxInvestment ? `$${(investor.maxInvestment / 1000)}K` : '?'}
            </span>
          </div>
        )}

        {/* Industries */}
        <div>
          <p className="text-xs font-semibold text-gray-600 mb-2">Industries:</p>
          <div className="flex flex-wrap gap-1">
            {industries.slice(0, 5).map((industry: string) => (
              <Badge key={industry} variant="secondary" className="text-xs">
                {industry}
              </Badge>
            ))}
            {industries.length > 5 && (
              <Badge variant="secondary" className="text-xs">+{industries.length - 5}</Badge>
            )}
          </div>
        </div>

        {/* Stages */}
        <div>
          <p className="text-xs font-semibold text-gray-600 mb-2">Stages:</p>
          <div className="flex flex-wrap gap-1">
            {stages.map((stage: string) => (
              <Badge key={stage} variant="outline" className="text-xs">
                {stage}
              </Badge>
            ))}
          </div>
        </div>

        {/* Geographic Focus */}
        {geoFocus.length > 0 && (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Globe className="h-4 w-4" />
            <span>{geoFocus.join(', ')}</span>
          </div>
        )}

        {/* Social Links */}
        <div className="flex gap-3 pt-2">
          {investor.website && (
            <a href={investor.website} target="_blank" rel="noopener noreferrer" 
               className="text-gray-600 hover:text-blue-600 transition-colors">
              <Globe className="h-5 w-5" />
            </a>
          )}
          {investor.linkedin && (
            <a href={investor.linkedin} target="_blank" rel="noopener noreferrer"
               className="text-gray-600 hover:text-blue-600 transition-colors">
              <Linkedin className="h-5 w-5" />
            </a>
          )}
          {investor.twitter && (
            <a href={investor.twitter} target="_blank" rel="noopener noreferrer"
               className="text-gray-600 hover:text-blue-600 transition-colors">
              <Twitter className="h-5 w-5" />
            </a>
          )}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between pt-3 border-t">
          <div className="text-xs text-gray-600">
            <span className="font-semibold">{investor.acceptedIntroductions}</span> introductions
          </div>
          {investor.responseRate > 0 && (
            <div className="text-xs text-green-600 font-semibold">
              {investor.responseRate}% response rate
            </div>
          )}
        </div>

        {canRequestIntro ? (
          <Button asChild className="w-full">
            <Link href={`/dashboard?requestIntro=${investor.id}`}>
              Request Introduction
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        ) : (
          <Button disabled className="w-full">
            <Lock className="mr-2 h-4 w-4" />
            Premium Feature
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

export default async function InvestorsPage() {
  const session = await getServerSession(authOptions);
  const subscription = await getUserSubscription(session?.user?.id);
  const investors = await getInvestors();

  const isPremium = subscription?.tier === 'PREMIUM';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <Building2 className="h-16 w-16" />
            </div>
            <h1 className="text-5xl font-bold mb-4">Investor Network</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Connect with verified angel investors and VCs actively seeking investment opportunities
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stats Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="text-3xl font-bold text-blue-600">{investors.length}</div>
              <div className="text-sm text-gray-600 mt-1">Active Investors</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="text-3xl font-bold text-green-600">$2.5B+</div>
              <div className="text-sm text-gray-600 mt-1">Capital Available</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="text-3xl font-bold text-purple-600">200+</div>
              <div className="text-sm text-gray-600 mt-1">Successful Intros</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="text-3xl font-bold text-orange-600">85%</div>
              <div className="text-sm text-gray-600 mt-1">Response Rate</div>
            </CardContent>
          </Card>
        </div>

        {/* Premium Access Notice */}
        {!isPremium && session && (
          <Card className="mb-8 border-2 border-purple-200 bg-gradient-to-r from-purple-50 to-blue-50">
            <CardContent className="py-6">
              <div className="flex items-start gap-4">
                <Lock className="h-6 w-6 text-purple-600 mt-1" />
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-2">Unlock Investor Introductions</h3>
                  <p className="text-gray-700 mb-4">
                    Upgrade to Premium to request warm introductions to investors in our network. 
                    Premium members get direct access to connect with verified angels and VCs.
                  </p>
                  <Button asChild>
                    <Link href="/pricing">
                      View Premium Plans
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Are you an investor? */}
        <Card className="mb-12 border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50">
          <CardContent className="py-6">
            <div className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-blue-600 mt-1" />
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-2">Are you an investor?</h3>
                <p className="text-gray-700 mb-4">
                  Join our network to access high-quality deal flow from startups vetted through 
                  our AI-powered pitch deck analysis. Get matched with relevant opportunities.
                </p>
                <Button asChild variant="outline">
                  <Link href="/investors/apply">
                    Apply to Join
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Investors Grid */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Active Investors</h2>
          {investors.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Building2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No active investors yet. Check back soon!</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Suspense fallback={<div>Loading investors...</div>}>
                {investors.map(investor => (
                  <InvestorCard 
                    key={investor.id} 
                    investor={investor}
                    canRequestIntro={isPremium}
                  />
                ))}
              </Suspense>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
