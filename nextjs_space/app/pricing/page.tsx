'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Check, ArrowRight, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function PricingPage() {
  const { data: session, status } = useSession() || {};
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState<string | null>(null);

  const handleSubscribe = async (tier: string) => {
    if (!session) {
      router.push('/signup');
      return;
    }

    setLoading(tier);

    try {
      const response = await fetch('/api/stripe/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tier }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || 'Failed to create checkout');
      }

      if (data?.url) {
        window.location.href = data.url;
      }
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error?.message || 'Something went wrong',
        variant: 'destructive',
      });
      setLoading(null);
    }
  };
  const plans = [
    {
      name: 'Starter',
      price: '$19',
      period: '/month',
      description: 'Perfect for getting started',
      features: [
        '5 pitch deck analyses per month',
        'Basic scoring (1-100)',
        'General optimization suggestions',
        'Email support',
        '48-hour turnaround',
      ],
      tier: 'STARTER',
      popular: false,
    },
    {
      name: 'Professional',
      price: '$49',
      period: '/month',
      description: 'For serious entrepreneurs',
      features: [
        '15 pitch deck analyses per month',
        'Detailed scoring with breakdown by category',
        'Advanced optimization suggestions',
        'Priority email support',
        '24-hour turnaround',
        'Improvement tracking',
      ],
      tier: 'PROFESSIONAL',
      popular: true,
    },
    {
      name: 'Premium',
      price: '$99',
      period: '/month',
      description: 'Maximum value for growing startups',
      features: [
        'Unlimited pitch deck analyses',
        'Comprehensive scoring breakdown',
        'Expert-level optimization suggestions',
        'Priority support (email & chat)',
        'Same-day turnaround',
        'Investor Presentation Masterclass',
        'Monthly strategy call (coming soon)',
      ],
      tier: 'PREMIUM',
      popular: false,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto max-w-6xl px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Choose Your <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Plan</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Select the perfect plan to accelerate your funding journey
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.tier}
                className={`relative rounded-2xl border-2 p-8 shadow-lg transition-all hover:shadow-xl ${
                  plan.popular
                    ? 'border-blue-500 bg-gradient-to-b from-blue-50 to-white'
                    : 'border-gray-200 bg-white'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold rounded-full">
                    MOST POPULAR
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                  <div className="flex items-end justify-center gap-1">
                    <span className="text-5xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground mb-2">{plan.period}</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => handleSubscribe(plan.tier)}
                  disabled={loading !== null}
                  className={`w-full ${
                    plan.popular
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600'
                      : ''
                  }`}
                  variant={plan.popular ? 'default' : 'outline'}
                >
                  {loading === plan.tier ? (
                    <>
                      <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      Get Started
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </>
                  )}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-4xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold mb-2">Can I change plans later?</h3>
              <p className="text-muted-foreground">
                Yes! You can upgrade or downgrade your plan at any time from your dashboard.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold mb-2">What file formats do you support?</h3>
              <p className="text-muted-foreground">
                We support PDF and PPTX formats with a maximum file size of 20MB.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold mb-2">How accurate is the analysis?</h3>
              <p className="text-muted-foreground">
                Our AI has been trained on thousands of successful pitch decks and incorporates best practices from top investors.
              </p>
            </div>
          </div>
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