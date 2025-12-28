import { SubscriptionTier } from '@prisma/client';

type TierLimits = {
  monthlyAnalyses: number;
  hasDetailedBreakdown: boolean;
  hasAdvancedSuggestions: boolean;
  hasPrioritySupport: boolean;
  hasMasterclass: boolean;
  hasConsultation: boolean;
};

export const SUBSCRIPTION_LIMITS: Record<SubscriptionTier, TierLimits> = {
  FREE: {
    monthlyAnalyses: 1, // 1 free analysis to try the platform
    hasDetailedBreakdown: false,
    hasAdvancedSuggestions: false,
    hasPrioritySupport: false,
    hasMasterclass: false,
    hasConsultation: false,
  },
  STARTER: {
    monthlyAnalyses: 5, // Increased from 3
    hasDetailedBreakdown: false,
    hasAdvancedSuggestions: false,
    hasPrioritySupport: false,
    hasMasterclass: false,
    hasConsultation: false,
  },
  PROFESSIONAL: {
    monthlyAnalyses: 15, // Increased from 10
    hasDetailedBreakdown: true,
    hasAdvancedSuggestions: true,
    hasPrioritySupport: true,
    hasMasterclass: false,
    hasConsultation: false,
  },
  PREMIUM: {
    monthlyAnalyses: 999, // Unlimited (999 is practical limit)
    hasDetailedBreakdown: true,
    hasAdvancedSuggestions: true,
    hasPrioritySupport: true,
    hasMasterclass: true,
    hasConsultation: true,
  },
};

// Updated market-competitive pricing (in cents)
export const STRIPE_PRICES = {
  STARTER: 1900, // $19/month
  PROFESSIONAL: 4900, // $49/month
  PREMIUM: 9900, // $99/month
};

export function getTierLimits(tier: SubscriptionTier): TierLimits {
  return SUBSCRIPTION_LIMITS[tier] || SUBSCRIPTION_LIMITS.FREE;
}