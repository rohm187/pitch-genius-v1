import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, DollarSign, Users, TrendingUp, Award, CheckCircle2, Zap } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Affiliate Program - Pitch Deck Capital | Earn 20% Recurring Commission',
  description: 'Join our affiliate program and earn 20% recurring commission on every referral. Help entrepreneurs succeed while building passive income.',
};

export default function AffiliatePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-blue-50 via-purple-50 to-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Zap className="w-4 h-4" />
              Earn Passive Income
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Become a <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Partner</span>
              <br />Earn 20% Recurring
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join our affiliate program and earn generous commissions by helping entrepreneurs secure funding with AI-powered pitch deck analysis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/affiliates/apply">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 text-lg px-8">
                  Apply Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="#how-it-works">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Commission Structure */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Generous Commission Structure</h2>
            <p className="text-lg text-muted-foreground">Earn recurring revenue for as long as your referrals stay subscribed</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-6 h-6 text-blue-600" />
                  Starter Plan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-600 mb-2">$3.80</div>
                <div className="text-sm text-muted-foreground mb-4">per month, per referral</div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span>20% of $19/month</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span>Recurring commission</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-white relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                MOST POPULAR
              </div>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-6 h-6 text-purple-600" />
                  Professional Plan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-purple-600 mb-2">$9.80</div>
                <div className="text-sm text-muted-foreground mb-4">per month, per referral</div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span>20% of $49/month</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span>Recurring commission</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-6 h-6 text-blue-600" />
                  Premium Plan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-600 mb-2">$19.80</div>
                <div className="text-sm text-muted-foreground mb-4">per month, per referral</div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span>20% of $99/month</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span>Recurring commission</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Example Earnings */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Your Potential Earnings</h2>
            <p className="text-lg text-muted-foreground">See what you could earn with just a few referrals</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b">
                <div>
                  <div className="font-semibold">10 Professional Plan Referrals</div>
                  <div className="text-sm text-muted-foreground">Average conversion rate: 15-25%</div>
                </div>
                <div className="text-2xl font-bold text-purple-600">$98/month</div>
              </div>
              <div className="flex items-center justify-between pb-4 border-b">
                <div>
                  <div className="font-semibold">25 Professional Plan Referrals</div>
                  <div className="text-sm text-muted-foreground">Realistic with consistent promotion</div>
                </div>
                <div className="text-2xl font-bold text-purple-600">$245/month</div>
              </div>
              <div className="flex items-center justify-between pb-4 border-b">
                <div>
                  <div className="font-semibold">50 Professional Plan Referrals</div>
                  <div className="text-sm text-muted-foreground">Top affiliates achieve this</div>
                </div>
                <div className="text-2xl font-bold text-purple-600">$490/month</div>
              </div>
              <div className="flex items-center justify-between pt-2">
                <div>
                  <div className="font-semibold">100 Professional Plan Referrals</div>
                  <div className="text-sm text-muted-foreground">Build a sustainable income stream</div>
                </div>
                <div className="text-3xl font-bold text-purple-600">$980/month</div>
              </div>
            </div>
            <div className="mt-8 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-center">
                <strong>💡 Pro Tip:</strong> These are recurring earnings. Once you build your referral base, you earn every month!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-lg text-muted-foreground">Start earning in 3 simple steps</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-xl font-semibold">Apply & Get Approved</h3>
              <p className="text-muted-foreground">
                Fill out our simple application form. Get approved within 24 hours and receive your unique referral link.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-purple-600">2</span>
              </div>
              <h3 className="text-xl font-semibold">Share Your Link</h3>
              <p className="text-muted-foreground">
                Promote Pitch Deck Capital to your audience through blog posts, social media, email, or your network.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-blue-600">3</span>
              </div>
              <h3 className="text-xl font-semibold">Earn Commissions</h3>
              <p className="text-muted-foreground">
                Earn 20% recurring commission on every subscription. Get paid monthly via PayPal or bank transfer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Partner With Us?</h2>
            <p className="text-lg text-muted-foreground">Benefits of joining our affiliate program</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Recurring Revenue</h3>
                  <p className="text-sm text-muted-foreground">
                    Earn monthly commissions for as long as your referrals remain subscribed. Build true passive income.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <DollarSign className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">High Conversion Rate</h3>
                  <p className="text-sm text-muted-foreground">
                    Our premium product, competitive pricing, and free trial help convert your referrals into paying customers.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">90-Day Cookie Duration</h3>
                  <p className="text-sm text-muted-foreground">
                    Your referrals are tracked for 90 days, giving them plenty of time to sign up and convert.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Marketing Materials</h3>
                  <p className="text-sm text-muted-foreground">
                    Get access to banners, email templates, and promotional content to help you succeed.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Real-Time Tracking</h3>
                  <p className="text-sm text-muted-foreground">
                    Monitor your clicks, conversions, and earnings in real-time through your affiliate dashboard.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Monthly Payouts</h3>
                  <p className="text-sm text-muted-foreground">
                    Get paid on the 1st of every month via PayPal or direct bank transfer. Minimum payout: $50.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Ideal Affiliates */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Perfect For</h2>
            <p className="text-lg text-muted-foreground">Who should join our affiliate program?</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-blue-50 to-white">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-4">📝</div>
                <h3 className="font-semibold mb-2">Bloggers & Content Creators</h3>
                <p className="text-sm text-muted-foreground">
                  Write about startups, entrepreneurship, or fundraising? Monetize your content.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-purple-50 to-white">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-4">💼</div>
                <h3 className="font-semibold mb-2">Business Consultants</h3>
                <p className="text-sm text-muted-foreground">
                  Help your clients improve their pitch decks and earn commissions on every referral.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-blue-50 to-white">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-4">🎓</div>
                <h3 className="font-semibold mb-2">Educators & Coaches</h3>
                <p className="text-sm text-muted-foreground">
                  Teach entrepreneurship or pitch skills? Recommend a tool that helps your students succeed.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto max-w-4xl px-4 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Start Earning?
          </h2>
          <p className="text-xl opacity-90">
            Join our affiliate program today and start building passive recurring income.
          </p>
          <Link href="/affiliates/apply">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Apply Now - It's Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <p className="text-sm opacity-75">
            No application fees. Get approved in 24 hours.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-gray-900 text-gray-400 text-center">
        <div className="container mx-auto max-w-6xl px-4">
          <p>© 2024 Pitch Deck Capital. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
