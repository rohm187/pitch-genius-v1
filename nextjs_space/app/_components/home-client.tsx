'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, FileText, BarChart3, Zap, Check, Star, Award } from 'lucide-react';
import { LeadCaptureModal } from '@/components/lead-capture-modal';
import { useState, useEffect } from 'react';

export function HomeClient() {
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [hasShownModal, setHasShownModal] = useState(false);

  useEffect(() => {
    // Check if modal was already shown in this session
    const modalShown = sessionStorage.getItem('leadModalShown');
    if (modalShown) {
      setHasShownModal(true);
      return;
    }

    let scrollTriggered = false;
    let timeTriggered = false;

    // Exit intent detection
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShownModal && !scrollTriggered && !timeTriggered) {
        setShowLeadModal(true);
        setHasShownModal(true);
        sessionStorage.setItem('leadModalShown', 'true');
      }
    };

    // Time on page trigger (30 seconds)
    const timeoutId = setTimeout(() => {
      if (!hasShownModal && !scrollTriggered) {
        timeTriggered = true;
        setShowLeadModal(true);
        setHasShownModal(true);
        sessionStorage.setItem('leadModalShown', 'true');
      }
    }, 30000);

    // Scroll depth trigger (70% of page)
    const handleScroll = () => {
      const scrollPercentage = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight;
      if (scrollPercentage > 0.7 && !hasShownModal && !timeTriggered) {
        scrollTriggered = true;
        setShowLeadModal(true);
        setHasShownModal(true);
        sessionStorage.setItem('leadModalShown', 'true');
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('scroll', handleScroll);

    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timeoutId);
    };
  }, [hasShownModal]);

  return (
    <>
      <div className="flex flex-col">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-purple-50 to-white py-20 md:py-32">
          <div className="container mx-auto max-w-6xl px-4">
            <div className="text-center space-y-6">
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
                <Award className="w-4 h-4" />
                Trusted by 500+ Startups
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                Turn Your <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Pitch Deck</span>
                <br />Into Funding Success
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Get AI-powered analysis and actionable insights to transform your pitch deck into an investor-ready masterpiece. Analyzed 1,000+ decks with 89% funding success rate.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link href="/signup">
                  <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 text-lg px-8">
                    Start Free Analysis
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8"
                  onClick={() => setShowLeadModal(true)}
                >
                  Get Expert Consultation
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-white border-y">
          <div className="container mx-auto max-w-6xl px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">1,000+</div>
                <div className="text-muted-foreground">Decks Analyzed</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-purple-600 mb-2">89%</div>
                <div className="text-muted-foreground">Funding Success Rate</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">$250M+</div>
                <div className="text-muted-foreground">Capital Raised</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-purple-600 mb-2">4.9/5</div>
                <div className="text-muted-foreground">Average Rating</div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
              <p className="text-lg text-muted-foreground">Three simple steps to funding readiness</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center">
                  <FileText className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold">1. Upload Your Deck</h3>
                <p className="text-muted-foreground">
                  Upload your pitch deck in PDF or PPTX format. Our system accepts files up to 20MB.
                </p>
              </div>
              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-purple-100 rounded-full flex items-center justify-center">
                  <BarChart3 className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold">2. Get AI Analysis</h3>
                <p className="text-muted-foreground">
                  Our AI analyzes 10 key criteria that investors care about most, providing detailed scores.
                </p>
              </div>
              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center">
                  <Zap className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold">3. Optimize & Win</h3>
                <p className="text-muted-foreground">
                  Implement our actionable suggestions to improve your pitch and secure funding.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto max-w-6xl px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Pitch Deck Capital?</h2>
              <p className="text-lg text-muted-foreground">Everything you need to impress investors</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Comprehensive 10-point analysis framework',
                'AI-powered insights from thousands of successful decks',
                'Actionable optimization suggestions',
                'Detailed scoring breakdown by category',
                'Expert-level feedback on design and content',
                'Track improvement over multiple iterations',
              ].map((feature, index) => (
                <div key={index} className="flex items-start gap-3 bg-white p-4 rounded-lg shadow-sm">
                  <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <span className="text-lg">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">What Founders Say</h2>
              <p className="text-lg text-muted-foreground">Real results from real entrepreneurs</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-br from-blue-50 to-white">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4">
                    &quot;Pitch Deck Capital helped us identify weak points in our deck that we completely overlooked. We secured $2M in seed funding within 3 months!&quot;
                  </p>
                  <div className="font-semibold">Sarah Chen</div>
                  <div className="text-sm text-muted-foreground">Founder, HealthTech Startup</div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-purple-50 to-white">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4">
                    &quot;The AI analysis was spot-on. We improved our score from 67 to 91 and immediately saw better investor engagement. Worth every penny!&quot;
                  </p>
                  <div className="font-semibold">Marcus Johnson</div>
                  <div className="text-sm text-muted-foreground">CEO, FinTech Solutions</div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-blue-50 to-white">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4">
                    &quot;As a first-time founder, I had no idea what investors wanted. This platform gave me a roadmap to success. Highly recommend!&quot;
                  </p>
                  <div className="font-semibold">Priya Patel</div>
                  <div className="text-sm text-muted-foreground">Founder, AI SaaS Platform</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="container mx-auto max-w-4xl px-4 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Get Funded?
            </h2>
            <p className="text-xl opacity-90">
              Join hundreds of entrepreneurs who have improved their pitch decks and secured funding.
            </p>
            <Link href="/signup">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                Get Started Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 bg-gray-900 text-gray-400 text-center">
          <div className="container mx-auto max-w-6xl px-4">
            <p>© 2024 Pitch Deck Capital. All rights reserved.</p>
          </div>
        </footer>
      </div>

      {/* Lead Capture Modal */}
      <LeadCaptureModal
        isOpen={showLeadModal}
        onClose={() => setShowLeadModal(false)}
        source="HOMEPAGE_POPUP"
      />
    </>
  );
}
