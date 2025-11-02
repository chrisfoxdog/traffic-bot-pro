import prisma from './index';

// Get or create user from Whop
export async function getOrCreateUser(whopUserId: string, email?: string, username?: string) {
  return prisma.user.upsert({
    where: { whopUserId },
    update: {
      email: email || undefined,
      username: username || undefined
    },
    create: {
      whopUserId,
      email: email || null,
      username: username || null
    },
  });
}

// Get user analytics
export async function getUserAnalytics(userId: number, days = 30) {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  return prisma.analytics.findMany({
    where: {
      userId,
      date: {
        gte: startDate,
      },
    },
    orderBy: {
      date: 'desc',
    },
  });
}

// Get active campaigns
export async function getActiveCampaigns(userId: number) {
  return prisma.campaign.findMany({
    where: {
      userId,
      isActive: true,
    },
    include: {
      posts: {
        take: 5,
        orderBy: {
          createdAt: 'desc',
        },
      },
    },
  });
}

// Get recent posts
export async function getRecentPosts(userId: number, limit = 20) {
  return prisma.post.findMany({
    where: { userId },
    take: limit,
    orderBy: {
      createdAt: 'desc',
    },
  });
}

// Get platform connections
export async function getPlatformConnections(userId: number) {
  return prisma.platformConnection.findMany({
    where: { userId },
  });
}

// Get revenue streams
export async function getRevenueStreams(userId: number) {
  return prisma.revenueStream.findMany({
    where: {
      userId,
      isActive: true,
    },
    orderBy: {
      revenue: 'desc',
    },
  });
}

// Get influencer stats
export async function getInfluencerStats(userId: number) {
  const total = await prisma.influencer.count({ where: { userId } });
  const contacted = await prisma.influencer.count({
    where: { userId, status: 'contacted' }
  });
  const responded = await prisma.influencer.count({
    where: { userId, status: 'responded' }
  });
  const converted = await prisma.influencer.count({
    where: { userId, status: 'converted' }
  });

  return { total, contacted, responded, converted };
}

// Create or update campaign
export async function upsertCampaign(
  userId: number,
  data: {
    name: string;
    targetUrl: string;
    postsPerDay?: number;
    dmsPerDay?: number;
  }
) {
  return prisma.campaign.create({
    data: {
      userId,
      name: data.name,
      targetUrl: data.targetUrl,
      postsPerDay: data.postsPerDay || 3,
      dmsPerDay: data.dmsPerDay || 6,
    },
  });
}

// Add influencer
export async function addInfluencer(
  userId: number,
  platform: string,
  username: string,
  handle: string,
  followers?: number
) {
  return prisma.influencer.upsert({
    where: {
      userId_platform_handle: {
        userId,
        platform,
        handle,
      },
    },
    update: {
      username,
      followers: followers || undefined,
    },
    create: {
      userId,
      platform,
      username,
      handle,
      followers: followers || null,
    },
  });
}

// Schedule post
export async function schedulePost(
  userId: number,
  campaignId: number | null,
  platform: string,
  content: string,
  scheduledAt: Date,
  mediaUrls?: string[]
) {
  return prisma.post.create({
    data: {
      userId,
      campaignId,
      platform,
      content,
      scheduledAt,
      mediaUrls: mediaUrls ? JSON.stringify(mediaUrls) : null,
    },
  });
}

// Update analytics
export async function updateAnalytics(
  userId: number,
  platform: string | null,
  data: {
    visits?: number;
    uniqueVisitors?: number;
    clicks?: number;
    conversions?: number;
    revenue?: number;
  }
) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const existing = await prisma.analytics.findFirst({
    where: {
      userId,
      platform,
      date: today,
    },
  });

  if (existing) {
    return prisma.analytics.update({
      where: { id: existing.id },
      data: {
        visits: existing.visits + (data.visits || 0),
        uniqueVisitors: existing.uniqueVisitors + (data.uniqueVisitors || 0),
        clicks: existing.clicks + (data.clicks || 0),
        conversions: existing.conversions + (data.conversions || 0),
        revenue: existing.revenue + (data.revenue || 0),
      },
    });
  } else {
    return prisma.analytics.create({
      data: {
        userId,
        platform,
        date: today,
        visits: data.visits || 0,
        uniqueVisitors: data.uniqueVisitors || 0,
        clicks: data.clicks || 0,
        conversions: data.conversions || 0,
        revenue: data.revenue || 0,
      },
    });
  }
}
