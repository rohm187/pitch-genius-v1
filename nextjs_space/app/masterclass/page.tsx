import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-options';
import { prisma } from '@/lib/db';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BookOpen, Target, Users, TrendingUp, MessageSquare, AlertTriangle, Award } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function MasterclassPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect('/login');
  }

  const userId = (session.user as any)?.id;

  // Check if user has Premium subscription
  const subscription = await prisma.subscription.findFirst({
    where: { userId },
    orderBy: { createdAt: 'desc' },
  });

  if (subscription?.tier !== 'PREMIUM') {
    redirect('/pricing');
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto max-w-4xl px-4 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full mb-4">
            <Award className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold">Investor Presentation Masterclass</h1>
          <p className="text-xl text-muted-foreground">
            Your complete guide to creating pitch decks that secure funding
          </p>
        </div>

        {/* Section 1: Crafting Your Story */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              1. Crafting Your Story and Narrative
            </CardTitle>
            <CardDescription>Build a compelling narrative that resonates with investors</CardDescription>
          </CardHeader>
          <CardContent className="prose prose-sm max-w-none space-y-4">
            <div>
              <h4 className="font-semibold text-base mb-2">The Power of Storytelling</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Investors do not just buy into ideas—they buy into stories. Your pitch deck should tell a compelling narrative that takes investors on a journey from problem to solution to opportunity.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-base mb-2">Key Elements of a Strong Narrative</h4>
              <ul className="text-sm text-muted-foreground space-y-2 list-disc pl-5">
                <li>Start with a relatable problem that creates urgency</li>
                <li>Introduce your unique insight or "aha moment"</li>
                <li>Show how your solution transforms the situation</li>
                <li>Paint a vision of the future with your company succeeding</li>
                <li>Make investors feel they are part of something bigger</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <p className="text-sm font-medium mb-1">Pro Tip:</p>
              <p className="text-sm text-muted-foreground">
                Use the "Before-After-Bridge" framework: Show the problem (before), paint the solution (after), and explain how you bridge the gap.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Section 2: Structure */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-purple-600" />
              2. Structuring the Perfect Pitch Deck
            </CardTitle>
            <CardDescription>The proven framework that wins investor attention</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-base mb-3">The Essential Slides (10-15 slides)</h4>
              <div className="space-y-3">
                {[
                  { num: 1, title: 'Problem', desc: 'Define the pain point clearly and emotionally' },
                  { num: 2, title: 'Solution', desc: 'Present your unique approach and key benefits' },
                  { num: 3, title: 'Market Opportunity', desc: 'Show the TAM, SAM, SOM with credible data' },
                  { num: 4, title: 'Product/Demo', desc: 'Visual proof of concept or working prototype' },
                  { num: 5, title: 'Business Model', desc: 'How you make money and unit economics' },
                  { num: 6, title: 'Traction', desc: 'Metrics, growth, partnerships, or early wins' },
                  { num: 7, title: 'Competition', desc: 'Competitive landscape and your advantages' },
                  { num: 8, title: 'Team', desc: 'Why you are uniquely positioned to execute' },
                  { num: 9, title: 'Financial Projections', desc: 'Realistic 3-5 year forecasts' },
                  { num: 10, title: 'Ask', desc: 'Clear funding amount and use of funds' },
                ].map((slide) => (
                  <div key={slide.num} className="flex gap-3 items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                      {slide.num}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{slide.title}</p>
                      <p className="text-sm text-muted-foreground">{slide.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section 3: Presenting */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-green-600" />
              3. Presenting with Confidence
            </CardTitle>
            <CardDescription>Master the art of pitch delivery</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-base mb-2">Delivery Best Practices</h4>
              <ul className="text-sm text-muted-foreground space-y-2 list-disc pl-5">
                <li>Practice until you can deliver without reading slides</li>
                <li>Start with a hook—a surprising stat or compelling story</li>
                <li>Maintain eye contact and read the room</li>
                <li>Use pauses for emphasis and to let key points sink in</li>
                <li>Show passion but remain professional</li>
                <li>Time yourself—aim for 10-12 minutes for a full pitch</li>
              </ul>
            </div>
            <div className="bg-green-50 p-4 rounded-lg border border-green-100">
              <p className="text-sm font-medium mb-1">Remember:</p>
              <p className="text-sm text-muted-foreground">
                Investors invest in people, not just ideas. Your confidence and clarity matter as much as your slides.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Section 4: Handling Questions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-orange-600" />
              4. Handling Investor Questions
            </CardTitle>
            <CardDescription>Turn tough questions into opportunities</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-base mb-2">Common Questions and How to Answer</h4>
              <div className="space-y-3">
                {[
                  {
                    q: '"Why now?"',
                    a: 'Highlight market trends, regulatory changes, or technology shifts that create urgency.',
                  },
                  {
                    q: '"What\'s your unfair advantage?"',
                    a: 'Point to proprietary tech, exclusive partnerships, or unique team expertise.',
                  },
                  {
                    q: '"How do you acquire customers?"',
                    a: 'Share specific channels, CAC, LTV, and early traction data.',
                  },
                  {
                    q: '"What if [competitor] does this?"',
                    a: 'Acknowledge competition respectfully, then emphasize your differentiation.',
                  },
                ].map((qa, index) => (
                  <div key={index} className="border-l-4 border-orange-200 pl-4">
                    <p className="font-medium text-sm mb-1">{qa.q}</p>
                    <p className="text-sm text-muted-foreground">{qa.a}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg border border-orange-100">
              <p className="text-sm font-medium mb-1">Pro Tip:</p>
              <p className="text-sm text-muted-foreground">
                If you do not know an answer, say so honestly and commit to following up. Never bluff.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Section 5: Follow-up */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              5. Follow-up Strategies
            </CardTitle>
            <CardDescription>Keep the momentum after your pitch</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-base mb-2">The 24-Hour Rule</h4>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                Send a thank-you email within 24 hours. Include:
              </p>
              <ul className="text-sm text-muted-foreground space-y-2 list-disc pl-5">
                <li>A brief recap of key points discussed</li>
                <li>Answers to any questions you couldn't address live</li>
                <li>A PDF version of your deck</li>
                <li>Any additional materials requested (data room, product demo, etc.)</li>
                <li>Clear next steps and timeline</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-base mb-2">Staying Top of Mind</h4>
              <ul className="text-sm text-muted-foreground space-y-2 list-disc pl-5">
                <li>Send monthly updates on key metrics and milestones</li>
                <li>Share relevant press mentions or customer wins</li>
                <li>Invite investors to product launches or events</li>
                <li>Be responsive but not pushy</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Section 6: Common Mistakes */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              6. Common Mistakes to Avoid
            </CardTitle>
            <CardDescription>Pitfalls that kill funding opportunities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                'Too much text on slides—use visuals and bullet points',
                'Unrealistic financial projections without backing data',
                'Not knowing your numbers cold (CAC, LTV, churn, etc.)',
                'Dismissing competition or claiming "no competitors"',
                'Spending too much time on the problem, not enough on solution',
                'No clear ask—be specific about funding needs',
                'Poor design that looks unprofessional',
                'Going over time—respect investor schedules',
              ].map((mistake, index) => (
                <div key={index} className="flex gap-3 items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-xs font-semibold">
                    ✗
                  </div>
                  <p className="text-sm text-muted-foreground">{mistake}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Final CTA */}
        <Card className="bg-gradient-to-br from-blue-600 to-purple-600 text-white border-0">
          <CardContent className="pt-6 text-center">
            <h3 className="text-2xl font-bold mb-2">Ready to Perfect Your Pitch?</h3>
            <p className="opacity-90 mb-4">
              Apply these lessons to your pitch deck and analyze it with our AI-powered tool
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}