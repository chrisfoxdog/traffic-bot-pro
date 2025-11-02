import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

// Seed endpoint for adding demo data to production
async function seedDatabase() {
  try {
    console.log('🌱 Seeding production database with demo data...');

    // Get demo user (use agent user ID or create generic)
    const whopUserId = process.env.NEXT_PUBLIC_WHOP_AGENT_USER_ID || 'user_demo';

    const user = await prisma.user.upsert({
      where: { whopUserId },
      update: {},
      create: {
        whopUserId,
        email: 'demo@trafficbot.pro',
        username: 'TrafficBot Demo',
        subscriptionTier: 'pro',
        subscriptionStatus: 'active',
      },
    });

    // Create platform connections
    const platforms = ['twitter', 'instagram', 'tiktok'];
    for (const platform of platforms) {
      await prisma.platformConnection.upsert({
        where: { userId_platform: { userId: user.id, platform } },
        update: {},
        create: {
          userId: user.id,
          platform,
          username: `@trafficbot_${platform}`,
          isActive: true,
        },
      });
    }

    // Create campaigns
    const campaigns = await Promise.all([
      prisma.campaign.upsert({
        where: { id: 1 },
        update: {},
        create: {
          userId: user.id,
          name: '🚀 Product Launch Campaign',
          targetUrl: 'https://trafficbot.pro/launch',
          isActive: true,
          postsPerDay: 10,
          dmsPerDay: 15,
        },
      }),
      prisma.campaign.upsert({
        where: { id: 2 },
        update: {},
        create: {
          userId: user.id,
          name: '💰 Affiliate Marketing Push',
          targetUrl: 'https://trafficbot.pro/affiliate',
          isActive: true,
          postsPerDay: 8,
          dmsPerDay: 12,
        },
      }),
      prisma.campaign.upsert({
        where: { id: 3 },
        update: {},
        create: {
          userId: user.id,
          name: '🎯 Brand Awareness Drive',
          targetUrl: 'https://trafficbot.pro/brand',
          isActive: true,
          postsPerDay: 6,
          dmsPerDay: 10,
        },
      }),
    ]);

    // Create posts
    const postTemplates = [
      { content: '🔥 Just launched our new AI-powered automation tool! Drive 1000s of visitors on autopilot.', platform: 'twitter', views: 2847, clicks: 156, engagement: 89 },
      { content: '💡 Pro tip: Automate your social media and watch your traffic explode.', platform: 'twitter', views: 1923, clicks: 98, engagement: 67 },
      { content: '🚀 New feature alert! Multi-platform posting is now live.', platform: 'instagram', views: 3421, clicks: 203, engagement: 124 },
      { content: '📊 Our users are seeing 300% more engagement with AI-generated content.', platform: 'tiktok', views: 5632, clicks: 389, engagement: 234 },
      { content: '⚡ Automation hack: Set up campaigns in 5 minutes, get traffic for 30 days.', platform: 'twitter', views: 1567, clicks: 87, engagement: 45 },
    ];

    for (let i = 0; i < 15; i++) {
      const template = postTemplates[i % postTemplates.length];
      const daysAgo = Math.floor(Math.random() * 7);
      const scheduledDate = new Date();
      scheduledDate.setDate(scheduledDate.getDate() - daysAgo);

      await prisma.post.create({
        data: {
          userId: user.id,
          campaignId: campaigns[i % 3].id,
          platform: template.platform,
          content: template.content,
          status: 'published',
          scheduledAt: scheduledDate,
          publishedAt: scheduledDate,
          views: template.views + Math.floor(Math.random() * 500),
          clicks: template.clicks + Math.floor(Math.random() * 50),
          engagement: template.engagement + Math.floor(Math.random() * 30),
          platformPostId: `post_${Math.random().toString(36).substr(2, 9)}`,
        },
      });
    }

    // Create 30 days of analytics
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);

      const baseVisits = 300 + Math.floor(Math.random() * 400);
      const baseClicks = Math.floor(baseVisits * 0.15);
      const baseConversions = Math.floor(baseClicks * 0.08);
      const baseRevenue = baseConversions * (49 + Math.random() * 100);

      await prisma.analytics.create({
        data: {
          userId: user.id,
          date,
          platform: null,
          visits: baseVisits,
          uniqueVisitors: Math.floor(baseVisits * 0.75),
          clicks: baseClicks,
          conversions: baseConversions,
          revenue: parseFloat(baseRevenue.toFixed(2)),
        },
      });
    }

    // Create influencers
    const influencers = [
      { platform: 'twitter', username: 'TechInfluencer', handle: '@techinfluencer', followers: 125000, status: 'responded' },
      { platform: 'instagram', username: 'MarketingPro', handle: '@marketingpro', followers: 89000, status: 'contacted' },
      { platform: 'tiktok', username: 'ViralGuru', handle: '@viralguru', followers: 456000, status: 'converted' },
    ];

    for (const inf of influencers) {
      await prisma.influencer.create({
        data: {
          userId: user.id,
          platform: inf.platform,
          username: inf.username,
          handle: inf.handle,
          followers: inf.followers,
          status: inf.status,
          lastContactedAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
        },
      });
    }

    // Create revenue streams
    const revenueStreams = [
      { name: 'Affiliate Commissions', type: 'affiliate', url: 'https://trafficbot.pro/affiliate', revenue: 3247.89 },
      { name: 'Course Sales', type: 'product', url: 'https://trafficbot.pro/course', revenue: 8956.34 },
      { name: 'Coaching Services', type: 'service', url: 'https://trafficbot.pro/coaching', revenue: 5430.00 },
      { name: 'SaaS Subscriptions', type: 'subscription', url: 'https://trafficbot.pro/saas', revenue: 12678.45 },
    ];

    for (const stream of revenueStreams) {
      await prisma.revenueStream.create({
        data: {
          userId: user.id,
          name: stream.name,
          type: stream.type,
          url: stream.url,
          revenue: stream.revenue,
          isActive: true,
        },
      });
    }

    return NextResponse.json({
      success: true,
      message: '✅ Production database seeded with demo data!',
      data: {
        user: user.username,
        campaigns: campaigns.length,
        posts: 15,
        analytics: '30 days',
        influencers: influencers.length,
        revenueStreams: revenueStreams.length,
      },
    });
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to seed database', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

// Allow both GET and POST
export async function GET() {
  return seedDatabase();
}

export async function POST() {
  return seedDatabase();
}
