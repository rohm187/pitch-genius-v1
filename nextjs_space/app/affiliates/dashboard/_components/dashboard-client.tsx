'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  DollarSign,
  Users,
  TrendingUp,
  Copy,
  CheckCircle2,
  Clock,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type Affiliate = {
  id: string;
  referralCode: string;
  status: string;
  totalEarnings: number;
  pendingEarnings: number;
  paidEarnings: number;
  totalReferrals: number;
  convertedReferrals: number;
  paypalEmail: string | null;
  createdAt: Date;
  referrals: Array<{
    id: string;
    status: string;
    commissionAmount: number;
    referredAt: Date;
    convertedAt: Date | null;
    referredUser: {
      email: string | null;
      createdAt: Date;
    };
  }>;
};

type Props = {
  affiliate: Affiliate;
};

export function AffiliateDashboardClient({ affiliate }: Props) {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const referralUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/signup?ref=${affiliate.referralCode}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralUrl);
    setCopied(true);
    toast({
      title: 'Copied!',
      description: 'Referral link copied to clipboard',
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return 'bg-green-100 text-green-700';
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-700';
      case 'SUSPENDED':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getReferralStatusColor = (status: string) => {
    switch (status) {
      case 'CONVERTED':
        return 'text-green-600';
      case 'PAID':
        return 'text-blue-600';
      case 'PENDING':
        return 'text-yellow-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <section className="py-8 bg-gradient-to-b from-blue-50 to-white border-b">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl md:text-4xl font-bold">Affiliate Dashboard</h1>
            <Badge className={getStatusColor(affiliate.status)}>
              {affiliate.status}
            </Badge>
          </div>
          <p className="text-muted-foreground">
            Track your earnings, referrals, and performance
          </p>
        </div>
      </section>

      {/* Status Alert */}
      {affiliate.status === 'PENDING' && (
        <section className="py-4 bg-yellow-50 border-b border-yellow-200">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yellow-900">Application Under Review</h3>
                <p className="text-sm text-yellow-700">
                  Your affiliate application is currently being reviewed. We'll notify you via email once it's approved, typically within 24 hours.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Stats */}
      <section className="py-8">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Earnings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  <span className="text-2xl font-bold">${(affiliate.totalEarnings / 100).toFixed(2)}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-yellow-600" />
                  <span className="text-2xl font-bold">${(affiliate.pendingEarnings / 100).toFixed(2)}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Referrals</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  <span className="text-2xl font-bold">{affiliate.totalReferrals}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Converted</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                  <span className="text-2xl font-bold">{affiliate.convertedReferrals}</span>
                </div>
                {affiliate.totalReferrals > 0 && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {((affiliate.convertedReferrals / affiliate.totalReferrals) * 100).toFixed(1)}% conversion rate
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Referral Link */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Your Referral Link</CardTitle>
              <CardDescription>
                Share this link to earn commissions on referrals
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    value={referralUrl}
                    readOnly
                    className="font-mono text-sm"
                  />
                  <Button onClick={copyToClipboard} variant="outline">
                    {copied ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 mr-2" />
                        Copy
                      </>
                    )}
                  </Button>
                </div>
                <div className="flex gap-2">
                  <Label className="text-sm font-medium">Referral Code:</Label>
                  <span className="text-sm font-mono bg-muted px-2 py-1 rounded">
                    {affiliate.referralCode}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Info */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Payment Information</CardTitle>
              <CardDescription>
                Your commission payments will be sent here
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">PayPal Email:</span>
                  <span className="text-sm font-medium">{affiliate.paypalEmail || 'Not set'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Minimum Payout:</span>
                  <span className="text-sm font-medium">$50.00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Payment Schedule:</span>
                  <span className="text-sm font-medium">Monthly (1st of each month)</span>
                </div>
              </div>
              {affiliate.pendingEarnings >= 5000 && (
                <div className="mt-4 p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-700">
                    ✅ You've reached the minimum payout threshold! Your earnings will be paid on the next payment cycle.
                  </p>
                </div>
              )}
              {affiliate.pendingEarnings < 5000 && affiliate.pendingEarnings > 0 && (
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-700">
                    💰 You need ${((5000 - affiliate.pendingEarnings) / 100).toFixed(2)} more to reach the minimum payout.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Referrals Table */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Referrals</CardTitle>
              <CardDescription>
                Track your referral conversions and earnings
              </CardDescription>
            </CardHeader>
            <CardContent>
              {affiliate.referrals.length === 0 ? (
                <div className="text-center py-12">
                  <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-4">No referrals yet</p>
                  <p className="text-sm text-muted-foreground">
                    Start sharing your referral link to earn commissions!
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Date</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Email</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Commission</th>
                      </tr>
                    </thead>
                    <tbody>
                      {affiliate.referrals.map((referral) => (
                        <tr key={referral.id} className="border-b hover:bg-muted/50">
                          <td className="py-3 px-4 text-sm">
                            {new Date(referral.referredAt).toLocaleDateString()}
                          </td>
                          <td className="py-3 px-4 text-sm">{referral.referredUser.email}</td>
                          <td className="py-3 px-4">
                            <Badge variant="outline" className={getReferralStatusColor(referral.status)}>
                              {referral.status}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-sm text-right font-medium">
                            ${(referral.commissionAmount / 100).toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-gray-900 text-gray-400 text-center mt-auto">
        <div className="container mx-auto max-w-6xl px-4">
          <p>© 2024 Pitch Deck Capital. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
