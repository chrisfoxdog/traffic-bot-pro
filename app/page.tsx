import { headers } from "next/headers";
import { whopSdk } from "@/lib/whop-api";
import { getOrCreateUser, getUserAnalytics, getActiveCampaigns, getRecentPosts, getPlatformConnections, getRevenueStreams, getInfluencerStats } from "@/lib/db/helpers";
import DashboardClient from "./components/DashboardClient";

export default async function Page() {
  try {
    let whopUserId: string;
    let userName: string;
    const userEmail: string | null = null;

    // In development, use demo user for screenshots
    const isDevelopment = process.env.NODE_ENV === 'development';

    if (isDevelopment) {
      // Use demo user for local development/screenshots
      whopUserId = process.env.NEXT_PUBLIC_WHOP_AGENT_USER_ID || 'user_demo';
      userName = 'TrafficBot Demo';
    } else {
      // Authenticate user with Whop in production
      const headersList = await headers();
      const { userId } = await whopSdk.verifyUserToken(headersList);
      whopUserId = userId;

      // Get real user data from Whop
      const userInfo = await whopSdk.users.getUser({
        userId: whopUserId
      });

      userName = userInfo.username || userInfo.name || whopUserId;
    }

    // Get or create user in database
    const user = await getOrCreateUser(whopUserId, userEmail || undefined, userName);

    // Fetch all user data in parallel
    const [
      analytics,
      campaigns,
      recentPosts,
      platformConnections,
      revenueStreams,
      influencerStats
    ] = await Promise.all([
      getUserAnalytics(user.id, 30),
      getActiveCampaigns(user.id),
      getRecentPosts(user.id, 20),
      getPlatformConnections(user.id),
      getRevenueStreams(user.id),
      getInfluencerStats(user.id)
    ]);

    // Calculate total metrics
    const totalVisits = analytics.reduce((sum, a) => sum + a.visits, 0);
    const totalClicks = analytics.reduce((sum, a) => sum + a.clicks, 0);
    const totalRevenue = analytics.reduce((sum, a) => sum + a.revenue, 0);
    const totalConversions = analytics.reduce((sum, a) => sum + a.conversions, 0);

    return (
      <DashboardClient
        user={{
          id: user.id,
          name: userName,
          email: userEmail,
          landingPageUrl: user.landingPageUrl
        }}
        stats={{
          totalVisits,
          totalClicks,
          totalRevenue,
          totalConversions
        }}
        campaigns={campaigns}
        recentPosts={recentPosts}
        platformConnections={platformConnections}
        revenueStreams={revenueStreams}
        influencerStats={influencerStats}
        analytics={analytics}
      />
    );
  } catch (error) {
    console.error('Error loading dashboard:', error);
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h1>Error Loading Dashboard</h1>
        <p>There was an error loading the TrafficBot Pro dashboard.</p>
        <pre style={{ textAlign: 'left', background: '#f5f5f5', padding: '20px', borderRadius: '8px' }}>
          {error instanceof Error ? error.message : 'Unknown error'}
        </pre>
      </div>
    );
  }
}
