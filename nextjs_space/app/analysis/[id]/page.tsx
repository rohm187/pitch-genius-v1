import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-options';
import { prisma } from '@/lib/db';
import { AnalysisClient } from './_components/analysis-client';

export const dynamic = 'force-dynamic';

export default async function AnalysisPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect('/login');
  }

  const userId = (session.user as any)?.id;

  const pitchDeck = await prisma.pitchDeck.findUnique({
    where: { id: params.id, userId },
    include: {
      analysis: true,
    },
  });

  if (!pitchDeck) {
    redirect('/dashboard');
  }

  if (!pitchDeck.analysis) {
    redirect('/dashboard');
  }

  return (
    <AnalysisClient
      pitchDeck={{
        id: pitchDeck.id,
        fileName: pitchDeck.fileName,
        uploadedAt: pitchDeck.uploadedAt.toISOString(),
      }}
      analysis={{
        overallScore: pitchDeck.analysis.overallScore,
        problemStatementScore: pitchDeck.analysis.problemStatementScore,
        solutionScore: pitchDeck.analysis.solutionScore,
        marketSizeScore: pitchDeck.analysis.marketSizeScore,
        businessModelScore: pitchDeck.analysis.businessModelScore,
        competitiveAdvantageScore: pitchDeck.analysis.competitiveAdvantageScore,
        teamScore: pitchDeck.analysis.teamScore,
        financialsScore: pitchDeck.analysis.financialsScore,
        tractionScore: pitchDeck.analysis.tractionScore,
        designScore: pitchDeck.analysis.designScore,
        callToActionScore: pitchDeck.analysis.callToActionScore,
        problemStatementFeedback: pitchDeck.analysis.problemStatementFeedback,
        solutionFeedback: pitchDeck.analysis.solutionFeedback,
        marketSizeFeedback: pitchDeck.analysis.marketSizeFeedback,
        businessModelFeedback: pitchDeck.analysis.businessModelFeedback,
        competitiveAdvantageFeedback: pitchDeck.analysis.competitiveAdvantageFeedback,
        teamFeedback: pitchDeck.analysis.teamFeedback,
        financialsFeedback: pitchDeck.analysis.financialsFeedback,
        tractionFeedback: pitchDeck.analysis.tractionFeedback,
        designFeedback: pitchDeck.analysis.designFeedback,
        callToActionFeedback: pitchDeck.analysis.callToActionFeedback,
        generalSuggestions: pitchDeck.analysis.generalSuggestions,
        analyzedAt: pitchDeck.analysis.analyzedAt.toISOString(),
      }}
    />
  );
}