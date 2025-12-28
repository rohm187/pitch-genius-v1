'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function AffiliateApplyPage() {
  const { data: session, status } = useSession() || {};
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    website: '',
    socialMedia: '',
    audience: '',
    promotionMethod: '',
    paypalEmail: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!session) {
      toast({
        title: 'Authentication Required',
        description: 'Please sign in to apply for the affiliate program.',
        variant: 'destructive',
      });
      router.push('/login?callbackUrl=/affiliates/apply');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/affiliates/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || 'Application failed');
      }

      setSubmitted(true);
      toast({
        title: 'Application Submitted!',
        description: 'We\'ll review your application and get back to you within 24 hours.',
      });
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error?.message || 'Something went wrong',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col min-h-screen">
        <section className="py-20 flex-1 flex items-center justify-center">
          <div className="container mx-auto max-w-2xl px-4">
            <Card>
              <CardContent className="p-12 text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10 text-green-600" />
                </div>
                <h1 className="text-3xl font-bold mb-4">Application Submitted!</h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Thank you for applying to our affiliate program. We'll review your application and send you an email within 24 hours with next steps.
                </p>
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    <strong>What's Next?</strong>
                  </p>
                  <ul className="text-sm text-muted-foreground text-left space-y-2 max-w-md mx-auto">
                    <li>• Check your email for our response</li>
                    <li>• Once approved, you'll receive your unique referral link</li>
                    <li>• Access your affiliate dashboard to track earnings</li>
                  </ul>
                </div>
                <div className="mt-8 flex gap-4 justify-center">
                  <Link href="/">
                    <Button variant="outline">Go Home</Button>
                  </Link>
                  {session && (
                    <Link href="/dashboard">
                      <Button>Go to Dashboard</Button>
                    </Link>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <section className="py-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto max-w-4xl px-4">
          <Link href="/affiliates">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Affiliate Program
            </Button>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Apply to Become an Affiliate</h1>
          <p className="text-xl text-muted-foreground">
            Fill out the form below to join our affiliate program and start earning 20% recurring commissions.
          </p>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-12 flex-1">
        <div className="container mx-auto max-w-2xl px-4">
          <Card>
            <CardHeader>
              <CardTitle>Affiliate Application</CardTitle>
              <CardDescription>
                Tell us about yourself and how you plan to promote Pitch Deck Capital
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name *</Label>
                  <Input
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    required
                    placeholder="John Doe"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    placeholder="john@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="website">Website/Blog URL</Label>
                  <Input
                    id="website"
                    type="url"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    placeholder="https://yourblog.com"
                  />
                  <p className="text-xs text-muted-foreground">Optional - Where do you create content?</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="socialMedia">Social Media Profiles</Label>
                  <Input
                    id="socialMedia"
                    value={formData.socialMedia}
                    onChange={(e) => setFormData({ ...formData, socialMedia: e.target.value })}
                    placeholder="Twitter, LinkedIn, Instagram, etc."
                  />
                  <p className="text-xs text-muted-foreground">Optional - Links to your social profiles</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="audience">Tell us about your audience *</Label>
                  <Textarea
                    id="audience"
                    value={formData.audience}
                    onChange={(e) => setFormData({ ...formData, audience: e.target.value })}
                    required
                    placeholder="Who is your audience? How many followers/subscribers do you have?"
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="promotionMethod">How will you promote Pitch Deck Capital? *</Label>
                  <Textarea
                    id="promotionMethod"
                    value={formData.promotionMethod}
                    onChange={(e) => setFormData({ ...formData, promotionMethod: e.target.value })}
                    required
                    placeholder="Blog posts, email newsletters, social media, YouTube videos, etc."
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="paypalEmail">PayPal Email for Payments *</Label>
                  <Input
                    id="paypalEmail"
                    type="email"
                    value={formData.paypalEmail}
                    onChange={(e) => setFormData({ ...formData, paypalEmail: e.target.value })}
                    required
                    placeholder="paypal@example.com"
                  />
                  <p className="text-xs text-muted-foreground">We'll send your commission payments to this email</p>
                </div>

                <div className="pt-4">
                  <Button type="submit" disabled={loading} className="w-full" size="lg">
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      'Submit Application'
                    )}
                  </Button>
                </div>

                <p className="text-xs text-center text-muted-foreground">
                  By submitting this form, you agree to our affiliate terms and conditions.
                </p>
              </form>
            </CardContent>
          </Card>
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
