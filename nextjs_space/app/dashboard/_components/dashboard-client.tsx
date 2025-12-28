'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { UploadDialog } from './upload-dialog';
import { FileText, TrendingUp, Upload, Calendar, Award, Building2, ArrowRight, Lock } from 'lucide-react';
import { format } from 'date-fns';

type DashboardClientProps = {
  user: {
    id: string;
    email: string;
    name: string;
  };
  subscription: {
    id: string;
    tier: string;
    status: string;
    analysesUsedThisMonth: number;
    monthlyAnalysisLimit: number;
    currentPeriodEnd: string | null;
  } | null;
  pitchDecks: Array<{
    id: string;
    fileName: string;
    uploadedAt: string;
    overallScore: number | null;
  }>;
};

export function DashboardClient({ user, subscription, pitchDecks }: DashboardClientProps) {
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);

  const tier = subscription?.tier || 'FREE';
  const usedAnalyses = subscription?.analysesUsedThisMonth || 0;
  const limitAnalyses = subscription?.monthlyAnalysisLimit || 0;
  const usagePercent = limitAnalyses > 0 ? (usedAnalyses / limitAnalyses) * 100 : 0;

  const canUpload = tier !== 'FREE' && (tier === 'PREMIUM' || usedAnalyses < limitAnalyses);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto max-w-7xl px-4 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground mt-1">Welcome back, {user.name || user.email}</p>
          </div>
          <Button
            onClick={() => setUploadDialogOpen(true)}
            disabled={!canUpload}
            className="bg-gradient-to-r from-blue-600 to-purple-600"
          >
            <Upload className="w-4 h-4 mr-2" />
            Upload Pitch Deck
          </Button>
        </div>

        {/* Subscription Card */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Award className="w-4 h-4" />
                Current Plan
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{tier}</div>
              {tier === 'FREE' ? (
                <Link href="/pricing">
                  <Button size="sm" variant="outline" className="mt-4 w-full">
                    Upgrade Now
                  </Button>
                </Link>
              ) : (
                <p className="text-sm text-muted-foreground mt-2">
                  {subscription?.currentPeriodEnd
                    ? `Renews ${format(new Date(subscription.currentPeriodEnd), 'MMM d, yyyy')}`
                    : ''}
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Usage This Month
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="text-2xl font-bold">
                  {usedAnalyses} / {tier === 'PREMIUM' ? '∞' : limitAnalyses}
                </div>
                {tier !== 'PREMIUM' && limitAnalyses > 0 && (
                  <Progress value={usagePercent} className="h-2" />
                )}
                <p className="text-sm text-muted-foreground">
                  {tier === 'PREMIUM'
                    ? 'Unlimited analyses'
                    : tier === 'FREE'
                    ? 'Upgrade to start analyzing'
                    : `${limitAnalyses - usedAnalyses} remaining`}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Total Analyses
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pitchDecks.length}</div>
              <p className="text-sm text-muted-foreground mt-2">
                {pitchDecks.length === 0 ? 'Upload your first deck!' : 'Pitch decks analyzed'}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Investor Network Section - Premium Feature */}
        {tier === 'PREMIUM' ? (
          <Card className="border-2 border-purple-200 bg-gradient-to-r from-purple-50 to-blue-50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-purple-600" />
                    Investor Network
                  </CardTitle>
                  <CardDescription>
                    Connect with verified angel investors and VCs
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                As a Premium member, you have exclusive access to request introductions to investors in our network. 
                Browse verified investors actively seeking opportunities in your industry.
              </p>
              <Button asChild>
                <Link href="/investors">
                  Browse Investors
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : tier !== 'FREE' ? (
          <Card className="border-2 border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-gray-400" />
                Investor Network
              </CardTitle>
              <CardDescription>
                Unlock investor introductions with Premium
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                Upgrade to Premium to request warm introductions to verified angel investors and VCs 
                actively seeking investment opportunities.
              </p>
              <Button asChild variant="outline">
                <Link href="/pricing">
                  Upgrade to Premium
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : null}

        {/* Recent Analyses */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Analyses</CardTitle>
            <CardDescription>Your pitch deck analysis history</CardDescription>
          </CardHeader>
          <CardContent>
            {pitchDecks.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No pitch decks analyzed yet</p>
                <p className="text-sm mt-2">Upload your first pitch deck to get started</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pitchDecks.map((deck) => (
                  <Link
                    key={deck.id}
                    href={`/analysis/${deck.id}`}
                    className="block p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        <FileText className="w-10 h-10 text-blue-600" />
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium truncate">{deck.fileName}</h3>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                            <Calendar className="w-3 h-3" />
                            {format(new Date(deck.uploadedAt), 'MMM d, yyyy')}
                          </div>
                        </div>
                      </div>
                      {deck.overallScore !== null && (
                        <div className="text-right">
                          <div className="text-2xl font-bold text-blue-600">
                            {deck.overallScore}
                          </div>
                          <div className="text-sm text-muted-foreground">Score</div>
                        </div>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <UploadDialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen} />
    </div>
  );
}