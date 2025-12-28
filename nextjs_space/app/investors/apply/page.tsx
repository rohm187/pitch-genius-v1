'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, CheckCircle, Building2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const INDUSTRIES = [
  'SaaS',
  'FinTech',
  'HealthTech',
  'EdTech',
  'E-commerce',
  'AI/ML',
  'Blockchain',
  'Consumer Apps',
  'Enterprise Software',
  'Hardware',
  'Biotech',
  'CleanTech',
  'PropTech',
  'Other'
];

const STAGES = [
  'Pre-Seed',
  'Seed',
  'Series A',
  'Series B',
  'Series C+',
  'Growth Stage'
];

const REGIONS = [
  'North America',
  'Europe',
  'Asia',
  'Latin America',
  'Middle East',
  'Africa',
  'Global'
];

export default function InvestorApplyPage() {
  const { data: session, status } = useSession() || {};
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    companyName: '',
    fullName: '',
    title: '',
    bio: '',
    website: '',
    linkedin: '',
    twitter: '',
    industries: [] as string[],
    stages: [] as string[],
    minInvestment: '',
    maxInvestment: '',
    geographicFocus: [] as string[],
    portfolioCompanies: ''
  });

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login?callbackUrl=/investors/apply');
    }
  }, [status, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleCheckboxChange = (field: 'industries' | 'stages' | 'geographicFocus', value: string) => {
    setFormData(prev => {
      const current = prev[field];
      const updated = current.includes(value)
        ? current.filter(item => item !== value)
        : [...current, value];
      return { ...prev, [field]: updated };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/investors/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setIsSuccess(true);
        toast({
          title: 'Application Submitted!',
          description: 'We\'ll review your application and get back to you within 2-3 business days.'
        });
      } else {
        toast({
          title: 'Error',
          description: data.error || 'Failed to submit application',
          variant: 'destructive'
        });
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Something went wrong. Please try again.',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <Card className="border-2">
            <CardContent className="pt-12 pb-8 text-center">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-4">Application Submitted!</h2>
              <p className="text-gray-600 mb-6">
                Thank you for your interest in joining Pitch Deck Capital's investor network.
                Our team will review your application and respond within 2-3 business days.
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-left">
                <h3 className="font-semibold text-blue-900 mb-2">Next Steps:</h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• We'll verify your investment credentials</li>
                  <li>• You'll receive an email confirmation once approved</li>
                  <li>• Access your investor dashboard to manage introduction requests</li>
                </ul>
              </div>
              <div className="flex gap-4 justify-center">
                <Button asChild>
                  <Link href="/">Return Home</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/dashboard">Go to Dashboard</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Building2 className="h-12 w-12 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold mb-4">
            Join Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Investor Network</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Connect with promising startups that have been vetted through our AI-powered pitch deck analysis
          </p>
        </div>

        <Card className="border-2">
          <CardHeader>
            <CardTitle>Investor Application</CardTitle>
            <CardDescription>
              Fill out the form below to become a partner investor on Pitch Deck Capital
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Basic Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <Label htmlFor="title">Title *</Label>
                    <Input
                      id="title"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      required
                      placeholder="Managing Partner"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="companyName">Company/Fund Name *</Label>
                  <Input
                    id="companyName"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    required
                    placeholder="Acme Ventures"
                  />
                </div>

                <div>
                  <Label htmlFor="bio">Bio *</Label>
                  <Textarea
                    id="bio"
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Tell us about your investment experience, background, and what you bring to startups..."
                  />
                </div>
              </div>

              {/* Online Presence */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Online Presence</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="website">Website</Label>
                    <Input
                      id="website"
                      name="website"
                      type="url"
                      value={formData.website}
                      onChange={handleChange}
                      placeholder="https://..."
                    />
                  </div>
                  <div>
                    <Label htmlFor="linkedin">LinkedIn</Label>
                    <Input
                      id="linkedin"
                      name="linkedin"
                      type="url"
                      value={formData.linkedin}
                      onChange={handleChange}
                      placeholder="https://linkedin.com/in/..."
                    />
                  </div>
                  <div>
                    <Label htmlFor="twitter">Twitter/X</Label>
                    <Input
                      id="twitter"
                      name="twitter"
                      value={formData.twitter}
                      onChange={handleChange}
                      placeholder="@username"
                    />
                  </div>
                </div>
              </div>

              {/* Investment Criteria */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Investment Criteria</h3>
                
                <div>
                  <Label>Industries of Interest *</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                    {INDUSTRIES.map(industry => (
                      <label key={industry} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.industries.includes(industry)}
                          onChange={() => handleCheckboxChange('industries', industry)}
                          className="rounded border-gray-300"
                        />
                        <span className="text-sm">{industry}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <Label>Investment Stages *</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                    {STAGES.map(stage => (
                      <label key={stage} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.stages.includes(stage)}
                          onChange={() => handleCheckboxChange('stages', stage)}
                          className="rounded border-gray-300"
                        />
                        <span className="text-sm">{stage}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="minInvestment">Minimum Investment (USD)</Label>
                    <Input
                      id="minInvestment"
                      name="minInvestment"
                      type="number"
                      value={formData.minInvestment}
                      onChange={handleChange}
                      placeholder="25000"
                    />
                  </div>
                  <div>
                    <Label htmlFor="maxInvestment">Maximum Investment (USD)</Label>
                    <Input
                      id="maxInvestment"
                      name="maxInvestment"
                      type="number"
                      value={formData.maxInvestment}
                      onChange={handleChange}
                      placeholder="500000"
                    />
                  </div>
                </div>

                <div>
                  <Label>Geographic Focus</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-2">
                    {REGIONS.map(region => (
                      <label key={region} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.geographicFocus.includes(region)}
                          onChange={() => handleCheckboxChange('geographicFocus', region)}
                          className="rounded border-gray-300"
                        />
                        <span className="text-sm">{region}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <Label htmlFor="portfolioCompanies">Notable Portfolio Companies</Label>
                  <Textarea
                    id="portfolioCompanies"
                    name="portfolioCompanies"
                    value={formData.portfolioCompanies}
                    onChange={handleChange}
                    rows={3}
                    placeholder="List some notable companies you've invested in (optional)"
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <Button
                  type="submit"
                  disabled={isLoading || formData.industries.length === 0 || formData.stages.length === 0}
                  className="flex-1"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'Submit Application'
                  )}
                </Button>
                <Button type="button" variant="outline" asChild>
                  <Link href="/investors">Cancel</Link>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
