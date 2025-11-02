import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding demo data for TrafficBot Pro screenshots...\n');

  // Create demo user (using your real Whop user ID from env)
  const whopUserId = process.env.NEXT_PUBLIC_WHOP_AGENT_USER_ID || 'user_demo';

  console.log('Creating demo user...');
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
  console.log(`✅ User created: ${user.username} (ID: ${user.id})\n`);

  // Create platform connections
  console.log('Creating platform connections...');
  const platforms = ['twitter', 'instagram', 'tiktok'];
  for (const platform of platforms) {
    await prisma.platformConnection.upsert({
      where: {
        userId_platform: {
          userId: user.id,
          platform,
        },
      },
      update: {},
      create: {
        userId: user.id,
        platform,
        username: `@trafficbot_${platform}`,
        isActive: true,
      },
    });
  }
  console.log('✅ Connected: Twitter, Instagram, TikTok\n');

  // Create demo campaigns
  console.log('Creating demo campaigns...');
  const campaigns = [
    {
      name: '🚀 Product Launch Campaign',
      targetUrl: 'https://trafficbot.pro/launch',
      isActive: true,
      postsPerDay: 10,
      dmsPerDay: 15,
    },
    {
      name: '💰 Affiliate Marketing Push',
      targetUrl: 'https://trafficbot.pro/affiliate',
      isActive: true,
      postsPerDay: 8,
      dmsPerDay: 12,
    },
    {
      name: '🎯 Brand Awareness Drive',
      targetUrl: 'https://trafficbot.pro/brand',
      isActive: true,
      postsPerDay: 6,
      dmsPerDay: 10,
    },
    {
      name: '📈 Growth Experiment',
      targetUrl: 'https://trafficbot.pro/growth',
      isActive: false,
      postsPerDay: 5,
      dmsPerDay: 8,
    },
  ];

  const createdCampaigns = [];
  for (const campaign of campaigns) {
    const created = await prisma.campaign.create({
      data: {
        userId: user.id,
        ...campaign,
      },
    });
    createdCampaigns.push(created);
    console.log(`✅ Campaign: ${campaign.name}`);
  }
  console.log('');

  // Create demo posts
  console.log('Creating demo posts...');
  const postTemplates = [
    { content: '🔥 Just launched our new AI-powered automation tool! Drive 1000s of visitors on autopilot. Check it out 👇', platform: 'twitter', views: 2847, clicks: 156, engagement: 89 },
    { content: '💡 Pro tip: Automate your social media and watch your traffic explode. Here\'s how we did it...', platform: 'twitter', views: 1923, clicks: 98, engagement: 67 },
    { content: '🚀 New feature alert! Multi-platform posting is now live. Schedule once, post everywhere.', platform: 'instagram', views: 3421, clicks: 203, engagement: 124 },
    { content: '📊 Our users are seeing 300% more engagement with AI-generated content. Want in?', platform: 'tiktok', views: 5632, clicks: 389, engagement: 234 },
    { content: '⚡ Automation hack: Set up your campaigns in 5 minutes, get traffic for 30 days straight.', platform: 'twitter', views: 1567, clicks: 87, engagement: 45 },
    { content: '🎯 Struggling with social media? Let AI handle it. Focus on what matters.', platform: 'instagram', views: 2134, clicks: 143, engagement: 78 },
    { content: '💰 Affiliate marketers: This tool just made your life 10x easier. DM for details.', platform: 'twitter', views: 1876, clicks: 165, engagement: 92 },
    { content: '🔥 Viral content on demand. No more writer\'s block. Just results.', platform: 'tiktok', views: 4521, clicks: 287, engagement: 156 },
    { content: '📈 From 0 to 10K visitors in 30 days. Here\'s our secret weapon...', platform: 'twitter', views: 3245, clicks: 234, engagement: 145 },
    { content: '🤖 AI + Social Media = Traffic on Autopilot. Try it free for 7 days.', platform: 'instagram', views: 2789, clicks: 189, engagement: 103 },
  ];

  let postCount = 0;
  for (const campaign of createdCampaigns.slice(0, 3)) {
    for (let i = 0; i < 5; i++) {
      const template = postTemplates[postCount % postTemplates.length];
      const daysAgo = Math.floor(Math.random() * 7);
      const scheduledDate = new Date();
      scheduledDate.setDate(scheduledDate.getDate() - daysAgo);

      await prisma.post.create({
        data: {
          userId: user.id,
          campaignId: campaign.id,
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
      postCount++;
    }
  }
  console.log(`✅ Created ${postCount} demo posts\n`);

  // Create analytics data
  console.log('Creating analytics data...');
  const today = new Date();
  for (let i = 0; i < 30; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);

    const baseVisits = 300 + Math.floor(Math.random() * 400);
    const baseClicks = Math.floor(baseVisits * 0.15);
    const baseConversions = Math.floor(baseClicks * 0.08);
    const baseRevenue = baseConversions * (49 + Math.random() * 100);

    // Overall analytics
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

    // Per-platform analytics
    for (const platform of platforms) {
      const platformVisits = Math.floor(baseVisits / 3) + Math.floor(Math.random() * 100);
      const platformClicks = Math.floor(platformVisits * 0.15);
      const platformConversions = Math.floor(platformClicks * 0.08);
      const platformRevenue = platformConversions * (49 + Math.random() * 100);

      await prisma.analytics.create({
        data: {
          userId: user.id,
          date,
          platform,
          visits: platformVisits,
          uniqueVisitors: Math.floor(platformVisits * 0.75),
          clicks: platformClicks,
          conversions: platformConversions,
          revenue: parseFloat(platformRevenue.toFixed(2)),
        },
      });
    }
  }
  console.log('✅ Created 30 days of analytics data\n');

  // Create influencers
  console.log('Creating influencer outreach data...');
  const influencers = [
    { platform: 'twitter', username: 'TechInfluencer', handle: '@techinfluencer', followers: 125000, status: 'responded' },
    { platform: 'instagram', username: 'MarketingPro', handle: '@marketingpro', followers: 89000, status: 'contacted' },
    { platform: 'tiktok', username: 'ViralGuru', handle: '@viralguru', followers: 456000, status: 'converted' },
    { platform: 'twitter', username: 'StartupAdvice', handle: '@startupadvice', followers: 67000, status: 'contacted' },
    { platform: 'instagram', username: 'GrowthHacker', handle: '@growthhacker', followers: 234000, status: 'responded' },
    { platform: 'tiktok', username: 'ContentKing', handle: '@contentking', followers: 178000, status: 'pending' },
  ];

  for (const inf of influencers) {
    const influencer = await prisma.influencer.create({
      data: {
        userId: user.id,
        platform: inf.platform,
        username: inf.username,
        handle: inf.handle,
        followers: inf.followers,
        status: inf.status,
        lastContactedAt: inf.status !== 'pending' ? new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000) : null,
        notes: inf.status === 'converted' ? 'Became a customer!' : undefined,
      },
    });

    // Add DM logs for contacted influencers
    if (inf.status !== 'pending') {
      await prisma.dmLog.create({
        data: {
          influencerId: influencer.id,
          message: `Hey ${inf.username}! Loved your recent content on ${inf.platform}. Would love to collaborate...`,
          status: inf.status === 'responded' || inf.status === 'converted' ? 'responded' : 'sent',
          sentAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
          responseAt: inf.status === 'responded' || inf.status === 'converted' ? new Date(Date.now() - Math.random() * 5 * 24 * 60 * 60 * 1000) : null,
          response: inf.status === 'responded' || inf.status === 'converted' ? 'Hey! Thanks for reaching out. Tell me more!' : undefined,
        },
      });
    }
  }
  console.log(`✅ Created ${influencers.length} influencer contacts\n`);

  // Create revenue streams
  console.log('Creating revenue streams...');
  const revenueStreams = [
    { name: 'Affiliate Commissions', type: 'affiliate', url: 'https://trafficbot.pro/affiliate', revenue: 3247.89, isActive: true },
    { name: 'Course Sales', type: 'product', url: 'https://trafficbot.pro/course', revenue: 8956.34, isActive: true },
    { name: 'Coaching Services', type: 'service', url: 'https://trafficbot.pro/coaching', revenue: 5430.00, isActive: true },
    { name: 'SaaS Subscriptions', type: 'subscription', url: 'https://trafficbot.pro/saas', revenue: 12678.45, isActive: true },
  ];

  for (const stream of revenueStreams) {
    await prisma.revenueStream.create({
      data: {
        userId: user.id,
        ...stream,
      },
    });
  }
  console.log('✅ Created revenue streams\n');

  // Summary
  console.log('📊 SEEDING COMPLETE! Summary:');
  console.log('================================');
  console.log(`✅ User: ${user.username}`);
  console.log(`✅ Campaigns: ${createdCampaigns.length}`);
  console.log(`✅ Posts: ${postCount}`);
  console.log(`✅ Analytics: 30 days × 4 entries = 120 records`);
  console.log(`✅ Influencers: ${influencers.length}`);
  console.log(`✅ Revenue Streams: ${revenueStreams.length}`);
  console.log(`✅ Platform Connections: ${platforms.length}`);
  console.log('================================\n');
  console.log('🎉 Your app is now ready for screenshots!');
  console.log('📸 Refresh your dashboard to see all the demo data.\n');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding data:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
