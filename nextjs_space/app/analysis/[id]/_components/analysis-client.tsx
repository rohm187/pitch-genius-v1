'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';

type AnalysisClientProps = {
  pitchDeck: {
    id: string;
    fileName: string;
    uploadedAt: string;
  };
  analysis: {
    overallScore: number;
    problemStatementScore: number;
    solutionScore: number;
    marketSizeScore: number;
    businessModelScore: number;
    competitiveAdvantageScore: number;
    teamScore: number;
    financialsScore: number;
    tractionScore: number;
    designScore: number;
    callToActionScore: number;
    problemStatementFeedback: string;
    solutionFeedback: string;
    marketSizeFeedback: string;
    businessModelFeedback: string;
    competitiveAdvantageFeedback: string;
    teamFeedback: string;
    financialsFeedback: string;
    tractionFeedback: string;
    designFeedback: string;
    callToActionFeedback: string;
    generalSuggestions: string;
    analyzedAt: string;
  };
};

function getScoreColor(score: number): string {
  if (score >= 80) return 'text-green-600';
  if (score >= 60) return 'text-yellow-600';
  return 'text-red-600';
}

function getScoreLabel(score: number): string {
  if (score >= 80) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 40) return 'Needs Improvement';
  return 'Critical Issues';
}

export function AnalysisClient({ pitchDeck, analysis }: AnalysisClientProps) {
  const criteria = [
    { name: 'Problem Statement', score: analysis.problemStatementScore, feedback: analysis.problemStatementFeedback },
    { name: 'Solution', score: analysis.solutionScore, feedback: analysis.solutionFeedback },
    { name: 'Market Size', score: analysis.marketSizeScore, feedback: analysis.marketSizeFeedback },
    { name: 'Business Model', score: analysis.businessModelScore, feedback: analysis.businessModelFeedback },
    { name: 'Competitive Advantage', score: analysis.competitiveAdvantageScore, feedback: analysis.competitiveAdvantageFeedback },
    { name: 'Team', score: analysis.teamScore, feedback: analysis.teamFeedback },
    { name: 'Financials', score: analysis.financialsScore, feedback: analysis.financialsFeedback },
    { name: 'Traction', score: analysis.tractionScore, feedback: analysis.tractionFeedback },
    { name: 'Design', score: analysis.designScore, feedback: analysis.designFeedback },
    { name: 'Call to Action', score: analysis.callToActionScore, feedback: analysis.callToActionFeedback },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto max-w-6xl px-4 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <h1 className="text-3xl font-bold mt-2">{pitchDeck.fileName}</h1>
            <p className="text-sm text-muted-foreground">
              Analyzed on {format(new Date(analysis.analyzedAt), 'MMMM d, yyyy')}
            </p>
          </div>
        </div>

        {/* Overall Score */}
        <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-2">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold mb-1">Overall Funding Readiness Score</h2>
                <p className="text-sm text-muted-foreground">
                  {getScoreLabel(analysis.overallScore)}
                </p>
              </div>
              <div className="text-center">
                <div className={`text-6xl font-bold ${getScoreColor(analysis.overallScore)}`}>
                  {analysis.overallScore}
                </div>
                <div className="text-sm text-muted-foreground">out of 100</div>
              </div>
            </div>
            <Progress value={analysis.overallScore} className="h-3 mt-6" />
          </CardContent>
        </Card>

        {/* Criteria Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Detailed Analysis</CardTitle>
            <CardDescription>Individual scores for each criterion</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {criteria.map((criterion, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{criterion.name}</h3>
                  <span className={`text-2xl font-bold ${getScoreColor(criterion.score)}`}>
                    {criterion.score}
                  </span>
                </div>
                <Progress value={criterion.score} className="h-2" />
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                  {criterion.feedback}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* General Suggestions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              Key Recommendations
            </CardTitle>
            <CardDescription>Actionable steps to improve your pitch deck</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none">
              <p className="whitespace-pre-line text-sm leading-relaxed">
                {analysis.generalSuggestions}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <h3 className="text-2xl font-bold">Ready to Improve Your Deck?</h3>
              <p className="opacity-90">
                Apply these insights and re-analyze to track your progress
              </p>
              <Link href="/dashboard">
                <Button size="lg" variant="secondary">
                  Upload New Version
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}