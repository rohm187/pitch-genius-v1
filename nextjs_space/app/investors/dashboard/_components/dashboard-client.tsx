'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Building2, 
  TrendingUp, 
  MessageSquare, 
  CheckCircle, 
  XCircle,
  Clock,
  Mail,
  Calendar
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type InvestorStatus = 'PENDING' | 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
type IntroductionStatus = 'PENDING' | 'ACCEPTED' | 'DECLINED' | 'COMPLETED' | 'CANCELLED';

interface Introduction {
  id: string;
  userId: string;
  investorId: string;
  pitchDeckId: string | null;
  status: IntroductionStatus;
  userMessage: string;
  investorResponse: string | null;
  requestedAt: Date;
  respondedAt: Date | null;
  completedAt: Date | null;
  user: {
    email: string | null;
    firstName: string | null;
    lastName: string | null;
  };
}

interface InvestorData {
  id: string;
  companyName: string;
  fullName: string;
  title: string;
  status: InvestorStatus;
  totalIntroductions: number;
  acceptedIntroductions: number;
  responseRate: number;
  introductions: Introduction[];
}

function getStatusColor(status: InvestorStatus) {
  switch (status) {
    case 'ACTIVE': return 'bg-green-100 text-green-800';
    case 'PENDING': return 'bg-yellow-100 text-yellow-800';
    case 'INACTIVE': return 'bg-gray-100 text-gray-800';
    case 'SUSPENDED': return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
}

function getIntroStatusColor(status: IntroductionStatus) {
  switch (status) {
    case 'PENDING': return 'bg-yellow-100 text-yellow-800';
    case 'ACCEPTED': return 'bg-blue-100 text-blue-800';
    case 'DECLINED': return 'bg-red-100 text-red-800';
    case 'COMPLETED': return 'bg-green-100 text-green-800';
    case 'CANCELLED': return 'bg-gray-100 text-gray-800';
    default: return 'bg-gray-100 text-gray-800';
  }
}

export default function InvestorDashboardClient({ investor }: { investor: InvestorData }) {
  const { toast } = useToast();
  const [responding, setResponding] = useState<string | null>(null);
  const [response, setResponse] = useState('');

  const handleRespond = async (introId: string, action: 'accept' | 'decline') => {
    try {
      const res = await fetch('/api/investors/respond', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          introductionId: introId,
          action,
          response: response || undefined
        })
      });

      if (res.ok) {
        toast({
          title: 'Response Sent',
          description: `Introduction ${action === 'accept' ? 'accepted' : 'declined'} successfully`
        });
        setResponding(null);
        setResponse('');
        window.location.reload();
      } else {
        const data = await res.json();
        toast({
          title: 'Error',
          description: data.error || 'Failed to send response',
          variant: 'destructive'
        });
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Something went wrong',
        variant: 'destructive'
      });
    }
  };

  const pendingIntros = investor.introductions.filter(i => i.status === 'PENDING');
  const activeIntros = investor.introductions.filter(i => i.status === 'ACCEPTED');
  const completedIntros = investor.introductions.filter(i => i.status === 'COMPLETED');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Investor Dashboard</h1>
              <p className="text-blue-100">{investor.companyName}</p>
            </div>
            <Badge className={getStatusColor(investor.status)}>
              {investor.status}
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Pending Status Alert */}
        {investor.status === 'PENDING' && (
          <Card className="mb-6 border-yellow-200 bg-yellow-50">
            <CardContent className="py-4">
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-yellow-900">Application Under Review</h3>
                  <p className="text-sm text-yellow-800 mt-1">
                    Your investor application is being reviewed. You'll receive an email once approved.
                    This typically takes 2-3 business days.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <MessageSquare className="h-8 w-8 text-blue-600" />
                <div>
                  <div className="text-2xl font-bold">{investor.totalIntroductions}</div>
                  <div className="text-sm text-gray-600">Total Requests</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <Clock className="h-8 w-8 text-yellow-600" />
                <div>
                  <div className="text-2xl font-bold">{pendingIntros.length}</div>
                  <div className="text-sm text-gray-600">Pending</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div>
                  <div className="text-2xl font-bold">{investor.acceptedIntroductions}</div>
                  <div className="text-sm text-gray-600">Accepted</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <TrendingUp className="h-8 w-8 text-purple-600" />
                <div>
                  <div className="text-2xl font-bold">{investor.responseRate}%</div>
                  <div className="text-sm text-gray-600">Response Rate</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pending Introductions */}
        {pendingIntros.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Pending Requests</h2>
            <div className="space-y-4">
              {pendingIntros.map(intro => (
                <Card key={intro.id} className="border-2 border-yellow-200">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">
                          {intro.user.firstName} {intro.user.lastName || ''}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                          <Mail className="h-4 w-4" />
                          {intro.user.email}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                          <Calendar className="h-4 w-4" />
                          {new Date(intro.requestedAt).toLocaleDateString()}
                        </div>
                      </div>
                      <Badge className={getIntroStatusColor(intro.status)}>
                        {intro.status}
                      </Badge>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4 mb-4">
                      <p className="text-sm font-semibold text-gray-700 mb-2">Message:</p>
                      <p className="text-sm text-gray-700">{intro.userMessage}</p>
                    </div>

                    {responding === intro.id ? (
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor={`response-${intro.id}`}>Your Response (Optional)</Label>
                          <Textarea
                            id={`response-${intro.id}`}
                            value={response}
                            onChange={(e) => setResponse(e.target.value)}
                            placeholder="Add a personal message to your response..."
                            rows={3}
                          />
                        </div>
                        <div className="flex gap-3">
                          <Button
                            onClick={() => handleRespond(intro.id, 'accept')}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Accept Introduction
                          </Button>
                          <Button
                            onClick={() => handleRespond(intro.id, 'decline')}
                            variant="destructive"
                          >
                            <XCircle className="mr-2 h-4 w-4" />
                            Decline
                          </Button>
                          <Button
                            onClick={() => {
                              setResponding(null);
                              setResponse('');
                            }}
                            variant="outline"
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <Button onClick={() => setResponding(intro.id)}>
                        Respond to Request
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Active Introductions */}
        {activeIntros.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Active Introductions</h2>
            <div className="space-y-4">
              {activeIntros.map(intro => (
                <Card key={intro.id}>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-lg">
                          {intro.user.firstName} {intro.user.lastName || ''}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                          <Mail className="h-4 w-4" />
                          {intro.user.email}
                        </div>
                      </div>
                      <Badge className={getIntroStatusColor(intro.status)}>
                        {intro.status}
                      </Badge>
                    </div>
                    {intro.investorResponse && (
                      <div className="bg-blue-50 rounded-lg p-3 text-sm">
                        <p className="font-semibold text-blue-900 mb-1">Your Response:</p>
                        <p className="text-blue-800">{intro.investorResponse}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* All Introductions History */}
        <div>
          <h2 className="text-2xl font-bold mb-4">All Requests</h2>
          {investor.introductions.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No introduction requests yet</p>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="pt-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Date</th>
                        <th className="text-left py-3 px-4 font-semibold">Founder</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                        <th className="text-left py-3 px-4 font-semibold">Response</th>
                      </tr>
                    </thead>
                    <tbody>
                      {investor.introductions.map(intro => (
                        <tr key={intro.id} className="border-b last:border-0">
                          <td className="py-3 px-4 text-sm">
                            {new Date(intro.requestedAt).toLocaleDateString()}
                          </td>
                          <td className="py-3 px-4">
                            <div className="text-sm font-medium">
                              {intro.user.firstName} {intro.user.lastName || ''}
                            </div>
                            <div className="text-xs text-gray-600">{intro.user.email}</div>
                          </td>
                          <td className="py-3 px-4">
                            <Badge className={getIntroStatusColor(intro.status)}>
                              {intro.status}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600">
                            {intro.respondedAt
                              ? new Date(intro.respondedAt).toLocaleDateString()
                              : '-'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
