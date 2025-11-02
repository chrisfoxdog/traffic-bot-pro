// Pricing Tiers & Feature Limits

export type PricingTier = 'free_trial' | 'starter' | 'pro' | 'agency';

export const PRICING_TIERS = {
  free_trial: {
    name: '7-Day Free Trial',
    price: 0,
    billingPeriod: 'trial',
    duration: 7, // days
    features: {
      campaigns: 1,
      postsPerDay: 2,
      dmsPerDay: 3,
      platforms: 2,
      revenueStreams: 2,
      influencers: 10,
      analytics: true,
      viralTools: true,
      autoPosting: true,
      autoDMs: true,
      support: 'email',
    },
    limits: {
      maxCampaigns: 1,
      maxPostsPerDay: 2,
      maxDMsPerDay: 3,
      maxPlatforms: 2,
      maxRevenueStreams: 2,
      maxInfluencers: 10,
    },
    description: 'Try all features free for 7 days. No credit card required!',
    badge: '🎁 FREE',
    ctaText: 'START FREE TRIAL',
  },

  starter: {
    name: 'Starter',
    price: 29,
    billingPeriod: 'month',
    features: {
      campaigns: 2,
      postsPerDay: 3,
      dmsPerDay: 6,
      platforms: 3,
      revenueStreams: 5,
      influencers: 50,
      analytics: true,
      viralTools: true,
      autoPosting: true,
      autoDMs: true,
      support: 'priority_email',
    },
    limits: {
      maxCampaigns: 2,
      maxPostsPerDay: 3,
      maxDMsPerDay: 6,
      maxPlatforms: 3,
      maxRevenueStreams: 5,
      maxInfluencers: 50,
    },
    description: 'Perfect for solo entrepreneurs and side hustlers',
    badge: '🚀 POPULAR',
    ctaText: 'START STARTER',
    popular: false,
  },

  pro: {
    name: 'Pro',
    price: 67,
    billingPeriod: 'month',
    features: {
      campaigns: 10,
      postsPerDay: 5,
      dmsPerDay: 12,
      platforms: 3,
      revenueStreams: 20,
      influencers: 200,
      analytics: true,
      viralTools: true,
      autoPosting: true,
      autoDMs: true,
      advancedAnalytics: true,
      abTesting: true,
      customBranding: true,
      support: 'priority_chat',
    },
    limits: {
      maxCampaigns: 10,
      maxPostsPerDay: 5,
      maxDMsPerDay: 12,
      maxPlatforms: 3,
      maxRevenueStreams: 20,
      maxInfluencers: 200,
    },
    description: 'For serious marketers who want maximum growth',
    badge: '🔥 BEST VALUE',
    ctaText: 'GO PRO',
    popular: true,
    savings: 'Save $81/year vs Starter',
  },

  agency: {
    name: 'Agency',
    price: 147,
    billingPeriod: 'month',
    features: {
      campaigns: 'unlimited',
      postsPerDay: 10,
      dmsPerDay: 30,
      platforms: 3,
      revenueStreams: 'unlimited',
      influencers: 'unlimited',
      analytics: true,
      viralTools: true,
      autoPosting: true,
      autoDMs: true,
      advancedAnalytics: true,
      abTesting: true,
      customBranding: true,
      whiteLabel: true,
      apiAccess: true,
      dedicatedSupport: true,
      support: '24/7_priority',
    },
    limits: {
      maxCampaigns: 999999,
      maxPostsPerDay: 10,
      maxDMsPerDay: 30,
      maxPlatforms: 3,
      maxRevenueStreams: 999999,
      maxInfluencers: 999999,
    },
    description: 'For agencies managing multiple clients',
    badge: '💎 ENTERPRISE',
    ctaText: 'GO AGENCY',
    popular: false,
    savings: 'Save $656/year vs Pro',
  },
};

// Feature comparison for pricing page
export const FEATURE_COMPARISON = [
  {
    category: 'Automation',
    features: [
      { name: 'Active Campaigns', starter: '2', pro: '10', agency: 'Unlimited' },
      { name: 'Posts per Day (per platform)', starter: '3', pro: '5', agency: '10' },
      { name: 'DMs per Day (total)', starter: '6', pro: '12', agency: '30' },
      { name: 'Connected Platforms', starter: '3', pro: '3', agency: '3' },
      { name: 'Auto-Posting', starter: true, pro: true, agency: true },
      { name: 'Auto-DMs', starter: true, pro: true, agency: true },
      { name: 'Smart Scheduling', starter: true, pro: true, agency: true },
    ],
  },
  {
    category: 'AI Tools',
    features: [
      { name: 'Viral Content Generator', starter: true, pro: true, agency: true },
      { name: 'Viral Score Predictor', starter: true, pro: true, agency: true },
      { name: 'Hashtag Optimizer', starter: true, pro: true, agency: true },
      { name: 'Influencer Scorer', starter: true, pro: true, agency: true },
      { name: 'Personalized DM Generator', starter: true, pro: true, agency: true },
      { name: 'A/B Testing Tools', starter: false, pro: true, agency: true },
    ],
  },
  {
    category: 'Analytics & Tracking',
    features: [
      { name: 'Real-Time Dashboard', starter: true, pro: true, agency: true },
      { name: 'Traffic Analytics', starter: true, pro: true, agency: true },
      { name: 'Revenue Streams', starter: '5', pro: '20', agency: 'Unlimited' },
      { name: 'Conversion Tracking', starter: true, pro: true, agency: true },
      { name: 'Advanced Analytics', starter: false, pro: true, agency: true },
      { name: 'Growth Projections', starter: true, pro: true, agency: true },
    ],
  },
  {
    category: 'Influencer Outreach',
    features: [
      { name: 'Max Influencers', starter: '50', pro: '200', agency: 'Unlimited' },
      { name: 'Contact History', starter: true, pro: true, agency: true },
      { name: 'Response Tracking', starter: true, pro: true, agency: true },
      { name: 'Influencer Scoring', starter: true, pro: true, agency: true },
    ],
  },
  {
    category: 'Premium Features',
    features: [
      { name: 'Custom Branding', starter: false, pro: true, agency: true },
      { name: 'White Label', starter: false, pro: false, agency: true },
      { name: 'API Access', starter: false, pro: false, agency: true },
      { name: 'Priority Support', starter: false, pro: true, agency: true },
      { name: 'Dedicated Support', starter: false, pro: false, agency: true },
    ],
  },
];

// Check if user can perform action based on tier
export function canPerformAction(
  userTier: PricingTier,
  action: keyof typeof PRICING_TIERS['starter']['limits'],
  currentCount: number
): { allowed: boolean; limit: number; message?: string } {
  const tier = PRICING_TIERS[userTier];
  const limit = tier.limits[action];

  if (currentCount >= limit) {
    return {
      allowed: false,
      limit,
      message: `You've reached the ${tier.name} plan limit of ${limit}. Upgrade to increase your limits!`,
    };
  }

  return { allowed: true, limit };
}

// Calculate trial end date
export function calculateTrialEndDate(startDate: Date): Date {
  const endDate = new Date(startDate);
  endDate.setDate(endDate.getDate() + PRICING_TIERS.free_trial.duration);
  return endDate;
}

// Check if trial is active
export function isTrialActive(trialEndDate: Date): boolean {
  return new Date() < trialEndDate;
}

// Get days remaining in trial
export function getDaysRemainingInTrial(trialEndDate: Date): number {
  const now = new Date();
  const diffTime = trialEndDate.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return Math.max(0, diffDays);
}

// Get recommended tier based on usage
export function getRecommendedTier(usage: {
  campaigns: number;
  postsPerDay: number;
  influencers: number;
}): PricingTier {
  if (usage.campaigns > 10 || usage.influencers > 200) {
    return 'agency';
  }
  if (usage.campaigns > 2 || usage.postsPerDay > 3 || usage.influencers > 50) {
    return 'pro';
  }
  return 'starter';
}

// Annual pricing (save 20%)
export const ANNUAL_PRICING = {
  starter: {
    monthly: 29,
    annual: 278, // Save $70
    savings: '$70/year',
  },
  pro: {
    monthly: 67,
    annual: 643, // Save $161
    savings: '$161/year',
  },
  agency: {
    monthly: 147,
    annual: 1411, // Save $353
    savings: '$353/year',
  },
};
