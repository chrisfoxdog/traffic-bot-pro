// Automation Scheduler - Handles automated posting and DM sending

import prisma from "@/lib/db";
import { generateViralContent, generatePersonalizedDM, getBestPostingTimes } from "@/lib/viral-engine";

// Process scheduled posts that are ready to publish
export async function processScheduledPosts() {
  const now = new Date();

  // Find posts that are scheduled to go out now
  const postsToPublish = await prisma.post.findMany({
    where: {
      status: "scheduled",
      scheduledAt: {
        lte: now,
      },
    },
    include: {
      user: {
        include: {
          platformConnections: true,
        },
      },
    },
  });

  for (const post of postsToPublish) {
    try {
      // Get platform connection
      const connection = post.user.platformConnections.find(
        (c) => c.platform === post.platform && c.isActive
      );

      if (!connection) {
        console.log(`No active connection for ${post.platform} for user ${post.userId}`);
        continue;
      }

      // In a real app, this would call the actual social media API
      // For now, we'll simulate the posting
      const published = await simulatePostPublish(post, connection);

      if (published) {
        // Update post status
        await prisma.post.update({
          where: { id: post.id },
          data: {
            status: "published",
            publishedAt: now,
            views: Math.floor(Math.random() * 500) + 100, // Simulated views
            clicks: Math.floor(Math.random() * 50) + 10, // Simulated clicks
            engagement: Math.floor(Math.random() * 30) + 5, // Simulated engagement
          },
        });

        // Update analytics
        await prisma.analytics.create({
          data: {
            userId: post.userId,
            platform: post.platform,
            date: now,
            visits: Math.floor(Math.random() * 50) + 10,
            clicks: Math.floor(Math.random() * 20) + 5,
            conversions: Math.floor(Math.random() * 3),
            revenue: Math.random() * 50,
          },
        });

        console.log(`✅ Published post ${post.id} to ${post.platform}`);
      }
    } catch (error) {
      console.error(`Error publishing post ${post.id}:`, error);

      await prisma.post.update({
        where: { id: post.id },
        data: { status: "failed" },
      });
    }
  }

  return postsToPublish.length;
}

// Auto-generate posts for active campaigns
export async function autoGeneratePosts() {
  const activeCampaigns = await prisma.campaign.findMany({
    where: { isActive: true },
    include: {
      user: {
        include: {
          platformConnections: true,
        },
      },
    },
  });

  let generated = 0;

  for (const campaign of activeCampaigns) {
    // Check how many posts scheduled for today
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const existingPosts = await prisma.post.count({
      where: {
        userId: campaign.userId,
        campaignId: campaign.id,
        scheduledAt: {
          gte: today,
          lt: tomorrow,
        },
      },
    });

    // Get active platforms
    const activePlatforms = campaign.user.platformConnections
      .filter((c) => c.isActive)
      .map((c) => c.platform);

    const totalPostsNeeded = activePlatforms.length * campaign.postsPerDay;

    if (existingPosts < totalPostsNeeded) {
      const postsToCreate = totalPostsNeeded - existingPosts;

      for (let i = 0; i < postsToCreate; i++) {
        const platform = activePlatforms[i % activePlatforms.length];
        const bestTimes = getBestPostingTimes(platform);
        const scheduledAt = bestTimes[Math.floor(Math.random() * bestTimes.length)];

        // Generate viral content
        const content = generateViralContent({
          topic: campaign.name,
          hookType: "valueProposition",
          platform,
          targetUrl: campaign.targetUrl,
        });

        await prisma.post.create({
          data: {
            userId: campaign.userId,
            campaignId: campaign.id,
            platform,
            content,
            scheduledAt,
            status: "scheduled",
          },
        });

        generated++;
      }
    }
  }

  console.log(`✅ Auto-generated ${generated} posts`);
  return generated;
}

// Send automated DMs to influencers
export async function sendAutomatedDMs() {
  const now = new Date();
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);

  // Get all users with active campaigns
  const users = await prisma.user.findMany({
    include: {
      campaigns: {
        where: { isActive: true },
      },
      influencers: {
        where: {
          status: "pending",
          OR: [
            { lastContactedAt: null },
            { lastContactedAt: { lt: yesterday } },
          ],
        },
      },
    },
  });

  let dmsSent = 0;

  for (const user of users) {
    if (user.campaigns.length === 0) continue;

    const campaign = user.campaigns[0]; // Use first active campaign

    // Send DMs according to campaign settings (dmsPerDay)
    const dmsToSend = Math.min(user.influencers.length, campaign.dmsPerDay);

    for (let i = 0; i < dmsToSend; i++) {
      const influencer = user.influencers[i];

      try {
        // Generate personalized DM
        const dmContent = generatePersonalizedDM({
          influencerName: influencer.username,
          platform: influencer.platform,
          yourOffer: campaign.targetUrl,
        });

        // In a real app, this would send via the platform API
        // For now, we'll log it
        const sent = await simulateDMSend(influencer, dmContent);

        if (sent) {
          // Update influencer
          await prisma.influencer.update({
            where: { id: influencer.id },
            data: {
              status: "contacted",
              lastContactedAt: now,
            },
          });

          // Log the DM
          await prisma.dmLog.create({
            data: {
              influencerId: influencer.id,
              message: dmContent,
              status: "sent",
              sentAt: now,
            },
          });

          dmsSent++;
          console.log(`✅ Sent DM to ${influencer.username} on ${influencer.platform}`);
        }
      } catch (error) {
        console.error(`Error sending DM to ${influencer.username}:`, error);
      }
    }
  }

  return dmsSent;
}

// Simulate post publishing (replace with real API calls)
interface PostWithUser {
  id: number;
  content: string;
  platform: string;
  userId: number;
}

interface PlatformConnection {
  id: number;
  platform: string;
  username: string | null;
  accessToken: string | null;
}

async function simulatePostPublish(post: PostWithUser, connection: PlatformConnection): Promise<boolean> {
  // In production, you would:
  // 1. Use the connection.accessToken to authenticate
  // 2. Call the actual API (Twitter API, Instagram Graph API, TikTok API)
  // 3. Handle rate limits and errors

  console.log(`[SIMULATED] Publishing to ${post.platform}:`, {
    content: post.content.substring(0, 50) + "...",
    platform: post.platform,
    username: connection.username,
  });

  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 100));

  return true; // Success
}

// Simulate DM sending (replace with real API calls)
interface Influencer {
  id: number;
  handle: string;
  platform: string;
  username: string;
}

async function simulateDMSend(influencer: Influencer, content: string): Promise<boolean> {
  // In production, you would:
  // 1. Get user's platform connection
  // 2. Use API to send DM
  // 3. Handle rate limits and errors

  console.log(`[SIMULATED] Sending DM to ${influencer.handle} on ${influencer.platform}:`, {
    preview: content.substring(0, 50) + "...",
  });

  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 100));

  return true; // Success
}

// Main automation runner (call this from a cron job or scheduled task)
export async function runAutomation() {
  console.log("🤖 Running automation tasks...");

  try {
    // 1. Process scheduled posts
    const postsPublished = await processScheduledPosts();
    console.log(`📝 Published ${postsPublished} posts`);

    // 2. Auto-generate new posts for campaigns
    const postsGenerated = await autoGeneratePosts();
    console.log(`🎨 Generated ${postsGenerated} new posts`);

    // 3. Send automated DMs
    const dmsSent = await sendAutomatedDMs();
    console.log(`💬 Sent ${dmsSent} DMs to influencers`);

    return {
      success: true,
      postsPublished,
      postsGenerated,
      dmsSent,
    };
  } catch (error) {
    console.error("❌ Automation error:", error);
    return {
      success: false,
      error: String(error),
    };
  }
}

// Analytics updater - simulate real-time traffic
export async function updateAnalytics() {
  const users = await prisma.user.findMany({
    include: {
      campaigns: {
        where: { isActive: true },
      },
    },
  });

  for (const user of users) {
    if (user.campaigns.length === 0) continue;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Create/update today's analytics
    await prisma.analytics.upsert({
      where: {
        userId_date_platform: {
          userId: user.id,
          date: today,
          platform: null as unknown as string,
        },
      },
      update: {
        visits: { increment: Math.floor(Math.random() * 50) + 10 },
        uniqueVisitors: { increment: Math.floor(Math.random() * 30) + 5 },
        clicks: { increment: Math.floor(Math.random() * 20) + 3 },
        conversions: { increment: Math.floor(Math.random() * 3) },
        revenue: { increment: Math.random() * 25 },
      },
      create: {
        userId: user.id,
        date: today,
        platform: null,
        visits: Math.floor(Math.random() * 50) + 10,
        uniqueVisitors: Math.floor(Math.random() * 30) + 5,
        clicks: Math.floor(Math.random() * 20) + 3,
        conversions: Math.floor(Math.random() * 3),
        revenue: Math.random() * 25,
      },
    });
  }

  console.log("📊 Updated analytics for all active users");
}
