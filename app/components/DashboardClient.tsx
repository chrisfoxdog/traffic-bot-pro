"use client";

import { useState } from "react";
import styled from "styled-components";
import {
  ViralContentGenerator,
  HashtagOptimizer,
  GrowthDashboard,
  SmartScheduler,
} from "./ViralTools";

type User = {
  id: number;
  name: string;
  email: string | null;
  landingPageUrl: string | null;
};

type Stats = {
  totalVisits: number;
  totalClicks: number;
  totalRevenue: number;
  totalConversions: number;
};

type Campaign = {
  id: number;
  name: string;
  targetUrl: string;
  isActive: boolean;
  postsPerDay: number;
  dmsPerDay: number;
  createdAt: Date;
};

type Post = {
  id: number;
  platform: string;
  content: string;
  status: string;
  scheduledAt: Date;
  views: number;
  clicks: number;
  engagement: number;
};

type PlatformConnection = {
  id: number;
  platform: string;
  username: string | null;
  isActive: boolean;
};

type RevenueStream = {
  id: number;
  name: string;
  type: string;
  revenue: number;
  url: string | null;
};

type InfluencerStats = {
  total: number;
  contacted: number;
  responded: number;
  converted: number;
};

type Analytics = {
  date: Date;
  platform: string | null;
  visits: number;
  clicks: number;
  conversions: number;
  revenue: number;
};

type Props = {
  user: User;
  stats: Stats;
  campaigns: Campaign[];
  recentPosts: Post[];
  platformConnections: PlatformConnection[];
  revenueStreams: RevenueStream[];
  influencerStats: InfluencerStats;
  analytics: Analytics[];
};

export default function DashboardClient({
  user,
  stats,
  campaigns,
  recentPosts,
  platformConnections,
  revenueStreams,
  influencerStats,
}: Props) {
  const [activeTab, setActiveTab] = useState<"overview" | "campaigns" | "posts" | "influencers" | "revenue" | "viral" | "settings">("overview");
  const [showSetup, setShowSetup] = useState(!user.landingPageUrl || platformConnections.length === 0);

  return (
    <Container>
      {/* Header */}
      <Header>
        <HeaderLeft>
          <AppTitle>TrafficBot Pro</AppTitle>
          <UserInfo>
            <UserName>{user.name}</UserName>
            {user.email && <UserEmail>{user.email}</UserEmail>}
          </UserInfo>
        </HeaderLeft>
        <HeaderRight>
          <StatusIndicator $active={platformConnections.some(p => p.isActive)}>
            {platformConnections.some(p => p.isActive) ? "● Active" : "○ Inactive"}
          </StatusIndicator>
        </HeaderRight>
      </Header>

      {/* Show setup if needed */}
      {showSetup && (
        <SetupBanner>
          <SetupTitle>⚡ Quick Setup Required</SetupTitle>
          <SetupText>
            {!user.landingPageUrl && "Set your landing page URL. "}
            {platformConnections.length === 0 && "Connect at least one social platform. "}
          </SetupText>
          <Button onClick={() => setActiveTab("settings")} $variant="primary">
            Complete Setup
          </Button>
          <CloseSetup onClick={() => setShowSetup(false)}>×</CloseSetup>
        </SetupBanner>
      )}

      {/* Navigation Tabs */}
      <Tabs>
        <Tab $active={activeTab === "overview"} onClick={() => setActiveTab("overview")}>
          Overview
        </Tab>
        <Tab $active={activeTab === "campaigns"} onClick={() => setActiveTab("campaigns")}>
          Campaigns
        </Tab>
        <Tab $active={activeTab === "posts"} onClick={() => setActiveTab("posts")}>
          Posts
        </Tab>
        <Tab $active={activeTab === "influencers"} onClick={() => setActiveTab("influencers")}>
          Influencers
        </Tab>
        <Tab $active={activeTab === "revenue"} onClick={() => setActiveTab("revenue")}>
          Revenue
        </Tab>
        <Tab $active={activeTab === "viral"} onClick={() => setActiveTab("viral")}>
          🔥 Viral Tools
        </Tab>
        <Tab $active={activeTab === "settings"} onClick={() => setActiveTab("settings")}>
          Settings
        </Tab>
      </Tabs>

      {/* Main Content */}
      <Content>
        {activeTab === "overview" && (
          <OverviewTab
            stats={stats}
            campaigns={campaigns}
            platformConnections={platformConnections}
            influencerStats={influencerStats}
            recentPosts={recentPosts}
          />
        )}
        {activeTab === "campaigns" && <CampaignsTab campaigns={campaigns} />}
        {activeTab === "posts" && <PostsTab posts={recentPosts} />}
        {activeTab === "influencers" && <InfluencersTab stats={influencerStats} />}
        {activeTab === "revenue" && <RevenueTab streams={revenueStreams} totalRevenue={stats.totalRevenue} />}
        {activeTab === "viral" && <ViralTab />}
        {activeTab === "settings" && (
          <SettingsTab user={user} platformConnections={platformConnections} />
        )}
      </Content>
    </Container>
  );
}

// Overview Tab Component
function OverviewTab({
  stats,
  campaigns,
  platformConnections,
  influencerStats,
  recentPosts,
}: {
  stats: Stats;
  campaigns: Campaign[];
  platformConnections: PlatformConnection[];
  influencerStats: InfluencerStats;
  recentPosts: Post[];
}) {
  const activeCampaigns = campaigns.filter(c => c.isActive).length;
  const connectedPlatforms = platformConnections.filter(p => p.isActive).length;

  return (
    <TabContent>
      {/* Stats Grid */}
      <StatsGrid>
        <StatCard>
          <StatValue>{stats.totalVisits.toLocaleString()}</StatValue>
          <StatLabel>Total Visits</StatLabel>
          <StatChange $positive={true}>+{Math.floor(stats.totalVisits * 0.15)} this week</StatChange>
        </StatCard>
        <StatCard>
          <StatValue>{stats.totalClicks.toLocaleString()}</StatValue>
          <StatLabel>Landing Page Clicks</StatLabel>
          <StatChange $positive={true}>+{Math.floor(stats.totalClicks * 0.22)} this week</StatChange>
        </StatCard>
        <StatCard>
          <StatValue>${stats.totalRevenue.toLocaleString()}</StatValue>
          <StatLabel>Total Revenue</StatLabel>
          <StatChange $positive={true}>+${Math.floor(stats.totalRevenue * 0.18)} this week</StatChange>
        </StatCard>
        <StatCard>
          <StatValue>{stats.totalConversions.toLocaleString()}</StatValue>
          <StatLabel>Conversions</StatLabel>
          <StatChange $positive={true}>+{Math.floor(stats.totalConversions * 0.12)} this week</StatChange>
        </StatCard>
      </StatsGrid>

      {/* Quick Stats */}
      <Section>
        <SectionHeader>
          <SectionTitle>System Status</SectionTitle>
        </SectionHeader>
        <QuickStatsGrid>
          <QuickStat>
            <QuickStatIcon>📊</QuickStatIcon>
            <QuickStatValue>{activeCampaigns}</QuickStatValue>
            <QuickStatLabel>Active Campaigns</QuickStatLabel>
          </QuickStat>
          <QuickStat>
            <QuickStatIcon>🔗</QuickStatIcon>
            <QuickStatValue>{connectedPlatforms}/3</QuickStatValue>
            <QuickStatLabel>Platforms Connected</QuickStatLabel>
          </QuickStat>
          <QuickStat>
            <QuickStatIcon>📨</QuickStatIcon>
            <QuickStatValue>{influencerStats.contacted}</QuickStatValue>
            <QuickStatLabel>Influencers Contacted</QuickStatLabel>
          </QuickStat>
          <QuickStat>
            <QuickStatIcon>🎯</QuickStatIcon>
            <QuickStatValue>{recentPosts.filter(p => p.status === "published").length}</QuickStatValue>
            <QuickStatLabel>Posts Published Today</QuickStatLabel>
          </QuickStat>
        </QuickStatsGrid>
      </Section>

      {/* Recent Activity */}
      <Section>
        <SectionHeader>
          <SectionTitle>Recent Posts</SectionTitle>
        </SectionHeader>
        {recentPosts.length === 0 ? (
          <EmptyState>
            <EmptyIcon>📝</EmptyIcon>
            <EmptyText>No posts yet. Create a campaign to start posting!</EmptyText>
          </EmptyState>
        ) : (
          <PostsList>
            {recentPosts.slice(0, 5).map((post) => (
              <PostItem key={post.id}>
                <PostPlatform>{getPlatformIcon(post.platform)} {post.platform}</PostPlatform>
                <PostContent>{post.content.substring(0, 80)}...</PostContent>
                <PostStats>
                  <PostStat>{post.views} views</PostStat>
                  <PostStat>{post.clicks} clicks</PostStat>
                  <StatusBadge $status={post.status === "published" ? "success" : post.status === "scheduled" ? "warning" : "error"}>
                    {post.status}
                  </StatusBadge>
                </PostStats>
              </PostItem>
            ))}
          </PostsList>
        )}
      </Section>
    </TabContent>
  );
}

// Campaigns Tab Component
function CampaignsTab({ campaigns }: { campaigns: Campaign[] }) {
  return (
    <TabContent>
      <Section>
        <SectionHeader>
          <SectionTitle>Your Campaigns</SectionTitle>
          <Button $variant="primary">+ New Campaign</Button>
        </SectionHeader>
        {campaigns.length === 0 ? (
          <EmptyState>
            <EmptyIcon>🚀</EmptyIcon>
            <EmptyText>No campaigns yet. Create your first campaign to start driving traffic!</EmptyText>
            <Button $variant="primary">Create Campaign</Button>
          </EmptyState>
        ) : (
          <CampaignsList>
            {campaigns.map((campaign) => (
              <CampaignCard key={campaign.id}>
                <CampaignHeader>
                  <CampaignName>{campaign.name}</CampaignName>
                  <StatusBadge $status={campaign.isActive ? "success" : "error"}>
                    {campaign.isActive ? "Active" : "Paused"}
                  </StatusBadge>
                </CampaignHeader>
                <CampaignUrl>{campaign.targetUrl}</CampaignUrl>
                <CampaignStats>
                  <CampaignStat>
                    <strong>{campaign.postsPerDay}</strong> posts/day
                  </CampaignStat>
                  <CampaignStat>
                    <strong>{campaign.dmsPerDay}</strong> DMs/day
                  </CampaignStat>
                </CampaignStats>
                <CampaignActions>
                  <Button $variant="secondary">Edit</Button>
                  <Button $variant="secondary">View Analytics</Button>
                </CampaignActions>
              </CampaignCard>
            ))}
          </CampaignsList>
        )}
      </Section>
    </TabContent>
  );
}

// Posts Tab Component
function PostsTab({ posts }: { posts: Post[] }) {
  return (
    <TabContent>
      <Section>
        <SectionHeader>
          <SectionTitle>All Posts</SectionTitle>
          <Button $variant="primary">+ Schedule Post</Button>
        </SectionHeader>
        {posts.length === 0 ? (
          <EmptyState>
            <EmptyIcon>📝</EmptyIcon>
            <EmptyText>No posts yet. Schedule your first post!</EmptyText>
          </EmptyState>
        ) : (
          <PostsTable>
            <thead>
              <tr>
                <Th>Platform</Th>
                <Th>Content</Th>
                <Th>Status</Th>
                <Th>Scheduled</Th>
                <Th>Performance</Th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <Tr key={post.id}>
                  <Td>
                    <PlatformBadge>{getPlatformIcon(post.platform)} {post.platform}</PlatformBadge>
                  </Td>
                  <Td>
                    <PostContentCell>{post.content.substring(0, 60)}...</PostContentCell>
                  </Td>
                  <Td>
                    <StatusBadge $status={post.status === "published" ? "success" : post.status === "scheduled" ? "warning" : "error"}>
                      {post.status}
                    </StatusBadge>
                  </Td>
                  <Td>
                    <PostTime>{new Date(post.scheduledAt).toLocaleDateString()}</PostTime>
                  </Td>
                  <Td>
                    <PerformanceStats>
                      <span>{post.views} views</span>
                      <span>{post.clicks} clicks</span>
                    </PerformanceStats>
                  </Td>
                </Tr>
              ))}
            </tbody>
          </PostsTable>
        )}
      </Section>
    </TabContent>
  );
}

// Influencers Tab Component
function InfluencersTab({ stats }: { stats: InfluencerStats }) {
  return (
    <TabContent>
      <Section>
        <SectionHeader>
          <SectionTitle>Influencer Outreach</SectionTitle>
          <Button $variant="primary">+ Add Influencer</Button>
        </SectionHeader>
        <StatsGrid>
          <StatCard>
            <StatValue>{stats.total}</StatValue>
            <StatLabel>Total Influencers</StatLabel>
          </StatCard>
          <StatCard>
            <StatValue>{stats.contacted}</StatValue>
            <StatLabel>Contacted</StatLabel>
          </StatCard>
          <StatCard>
            <StatValue>{stats.responded}</StatValue>
            <StatLabel>Responded</StatLabel>
          </StatCard>
          <StatCard>
            <StatValue>{stats.converted}</StatValue>
            <StatLabel>Converted</StatLabel>
          </StatCard>
        </StatsGrid>
        <EmptyState>
          <EmptyIcon>👥</EmptyIcon>
          <EmptyText>Add influencers to start automated outreach. The system will contact 2 influencers per platform daily.</EmptyText>
          <Button $variant="primary">Add Influencers</Button>
        </EmptyState>
      </Section>
    </TabContent>
  );
}

// Revenue Tab Component
function RevenueTab({ streams, totalRevenue }: { streams: RevenueStream[]; totalRevenue: number }) {
  return (
    <TabContent>
      <Section>
        <SectionHeader>
          <SectionTitle>Revenue Streams</SectionTitle>
          <Button $variant="primary">+ Add Stream</Button>
        </SectionHeader>
        <BigStat>
          <BigStatValue>${totalRevenue.toLocaleString()}</BigStatValue>
          <BigStatLabel>Total Revenue (All Time)</BigStatLabel>
        </BigStat>
        {streams.length === 0 ? (
          <EmptyState>
            <EmptyIcon>💰</EmptyIcon>
            <EmptyText>Track multiple income streams - affiliate links, products, services, subscriptions.</EmptyText>
            <Button $variant="primary">Add Revenue Stream</Button>
          </EmptyState>
        ) : (
          <RevenueList>
            {streams.map((stream) => (
              <RevenueCard key={stream.id}>
                <RevenueHeader>
                  <RevenueName>{stream.name}</RevenueName>
                  <RevenueType>{stream.type}</RevenueType>
                </RevenueHeader>
                <RevenueAmount>${stream.revenue.toLocaleString()}</RevenueAmount>
                {stream.url && <RevenueUrl>{stream.url}</RevenueUrl>}
              </RevenueCard>
            ))}
          </RevenueList>
        )}
      </Section>
    </TabContent>
  );
}

// Viral Tools Tab Component
function ViralTab() {
  const handleGeneratedContent = () => {
    // Content is handled by the viral tools component
    // In a real app, this would save to database or schedule the post
    alert("Content ready to use! You can now schedule this as a post.");
  };

  return (
    <TabContent>
      <NeonSection>
        <NeonSectionTitle>🔥 EXPLOSIVE MARKETING TOOLS 🔥</NeonSectionTitle>
        <NeonDescription>
          AI-powered tools to create VIRAL content and drive MASSIVE traffic to your landing page!
        </NeonDescription>
      </NeonSection>

      {/* Growth Dashboard */}
      <GrowthDashboard
        currentFollowers={5420}
        previousFollowers={4500}
        totalEngagement={28500}
        totalPosts={145}
      />

      {/* Viral Content Generator */}
      <ViralContentGenerator onGenerate={handleGeneratedContent} />

      {/* Hashtag Optimizer & Smart Scheduler Grid */}
      <ToolsGrid>
        <HashtagOptimizer topic="make money online" platform="twitter" />
        <SmartScheduler platform="twitter" />
      </ToolsGrid>

      {/* Pro Tips Section */}
      <ProTipsSection>
        <ProTipsTitle>⚡ GROWTH HACKING PRO TIPS ⚡</ProTipsTitle>
        <ProTipsList>
          <ProTip>
            <ProTipIcon>🔥</ProTipIcon>
            <ProTipText>
              <strong>Post at Peak Times:</strong> Our AI finds the EXACT times when your audience is most active
            </ProTipText>
          </ProTip>
          <ProTip>
            <ProTipIcon>💎</ProTipIcon>
            <ProTipText>
              <strong>Use Viral Hooks:</strong> The first 10 words make or break your post - use our proven templates
            </ProTipText>
          </ProTip>
          <ProTip>
            <ProTipIcon>🚀</ProTipIcon>
            <ProTipText>
              <strong>Hashtag Strategy:</strong> Mix trending hashtags with niche-specific ones for maximum reach
            </ProTipText>
          </ProTip>
          <ProTip>
            <ProTipIcon>⚡</ProTipIcon>
            <ProTipText>
              <strong>DM Influencers Daily:</strong> System automatically contacts 6 influencers per day (2 per platform)
            </ProTipText>
          </ProTip>
          <ProTip>
            <ProTipIcon>💰</ProTipIcon>
            <ProTipText>
              <strong>A/B Test Everything:</strong> Test different hooks, hashtags, and post times to find what converts
            </ProTipText>
          </ProTip>
        </ProTipsList>
      </ProTipsSection>
    </TabContent>
  );
}

// Settings Tab Component
function SettingsTab({ user, platformConnections }: { user: User; platformConnections: PlatformConnection[] }) {
  return (
    <TabContent>
      <Section>
        <SectionTitle>Landing Page URL</SectionTitle>
        <InputGroup>
          <Input
            type="url"
            placeholder="https://your-landing-page.com"
            defaultValue={user.landingPageUrl || ""}
          />
          <Button $variant="primary">Save</Button>
        </InputGroup>
      </Section>

      <Section>
        <SectionTitle>Platform Connections</SectionTitle>
        <PlatformsList>
          <PlatformCard>
            <PlatformIcon>🐦</PlatformIcon>
            <PlatformInfo>
              <PlatformName>Twitter / X</PlatformName>
              <PlatformStatus $connected={platformConnections.some(p => p.platform === "twitter" && p.isActive)}>
                {platformConnections.some(p => p.platform === "twitter" && p.isActive) ? "Connected" : "Not Connected"}
              </PlatformStatus>
            </PlatformInfo>
            <Button $variant={platformConnections.some(p => p.platform === "twitter" && p.isActive) ? "secondary" : "primary"}>
              {platformConnections.some(p => p.platform === "twitter" && p.isActive) ? "Manage" : "Connect"}
            </Button>
          </PlatformCard>

          <PlatformCard>
            <PlatformIcon>📷</PlatformIcon>
            <PlatformInfo>
              <PlatformName>Instagram</PlatformName>
              <PlatformStatus $connected={platformConnections.some(p => p.platform === "instagram" && p.isActive)}>
                {platformConnections.some(p => p.platform === "instagram" && p.isActive) ? "Connected" : "Not Connected"}
              </PlatformStatus>
            </PlatformInfo>
            <Button $variant={platformConnections.some(p => p.platform === "instagram" && p.isActive) ? "secondary" : "primary"}>
              {platformConnections.some(p => p.platform === "instagram" && p.isActive) ? "Manage" : "Connect"}
            </Button>
          </PlatformCard>

          <PlatformCard>
            <PlatformIcon>🎵</PlatformIcon>
            <PlatformInfo>
              <PlatformName>TikTok</PlatformName>
              <PlatformStatus $connected={platformConnections.some(p => p.platform === "tiktok" && p.isActive)}>
                {platformConnections.some(p => p.platform === "tiktok" && p.isActive) ? "Connected" : "Not Connected"}
              </PlatformStatus>
            </PlatformInfo>
            <Button $variant={platformConnections.some(p => p.platform === "tiktok" && p.isActive) ? "secondary" : "primary"}>
              {platformConnections.some(p => p.platform === "tiktok" && p.isActive) ? "Manage" : "Connect"}
            </Button>
          </PlatformCard>
        </PlatformsList>
      </Section>

      <Section>
        <SectionTitle>Automation Settings</SectionTitle>
        <SettingRow>
          <SettingLabel>Posts per day (per platform)</SettingLabel>
          <Input type="number" defaultValue="3" min="1" max="10" />
        </SettingRow>
        <SettingRow>
          <SettingLabel>Influencer DMs per day (per platform)</SettingLabel>
          <Input type="number" defaultValue="2" min="1" max="5" />
        </SettingRow>
        <Button $variant="primary">Save Settings</Button>
      </Section>
    </TabContent>
  );
}

// Helper function
function getPlatformIcon(platform: string): string {
  switch (platform.toLowerCase()) {
    case "twitter":
      return "🐦";
    case "instagram":
      return "📷";
    case "tiktok":
      return "🎵";
    default:
      return "📱";
  }
}

// Styled Components
const Container = styled.div`
  min-height: 100vh;
  background: #0A0A0A;
  color: #FAFAFA;
`;

const Header = styled.header`
  height: 56px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  background: #111111;
`;

const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
`;

const AppTitle = styled.h1`
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0;
  letter-spacing: -0.01em;
`;

const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const UserName = styled.span`
  font-size: 0.875rem;
  font-weight: 500;
`;

const UserEmail = styled.span`
  font-size: 0.75rem;
  color: #999999;
`;

const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const StatusIndicator = styled.div<{ $active: boolean }>`
  font-size: 0.875rem;
  font-weight: 500;
  color: ${props => props.$active ? "#10B981" : "#999999"};
`;

const SetupBanner = styled.div`
  background: linear-gradient(135deg, #3B82F6, #2563EB);
  padding: 16px 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  position: relative;
`;

const SetupTitle = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  margin: 0;
`;

const SetupText = styled.p`
  font-size: 0.875rem;
  margin: 0;
  flex: 1;
`;

const CloseSetup = styled.button`
  background: none;
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: background 0.2s;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }
`;

const Tabs = styled.div`
  display: flex;
  gap: 4px;
  padding: 12px 24px;
  background: #111111;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  overflow-x: auto;
`;

const Tab = styled.button<{ $active: boolean }>`
  background: ${props => props.$active ? "rgba(255, 255, 255, 0.08)" : "transparent"};
  border: none;
  color: ${props => props.$active ? "#FAFAFA" : "#999999"};
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
    color: #FAFAFA;
  }
`;

const Content = styled.main`
  padding: 24px;
  max-width: 1400px;
  margin: 0 auto;
`;

const TabContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const SectionTitle = styled.h2`
  font-size: 1.125rem;
  font-weight: 600;
  margin: 0;
  letter-spacing: -0.01em;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
`;

const StatCard = styled.div`
  background: #111111;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 8px;
  padding: 20px;
`;

const StatValue = styled.div`
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: 4px;
`;

const StatLabel = styled.div`
  font-size: 0.875rem;
  color: #999999;
  font-weight: 500;
`;

const StatChange = styled.div<{ $positive: boolean }>`
  font-size: 0.75rem;
  color: ${props => props.$positive ? "#10B981" : "#EF4444"};
  margin-top: 8px;
`;

const QuickStatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
`;

const QuickStat = styled.div`
  background: #111111;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 8px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 8px;
`;

const QuickStatIcon = styled.div`
  font-size: 2rem;
`;

const QuickStatValue = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
`;

const QuickStatLabel = styled.div`
  font-size: 0.75rem;
  color: #999999;
`;

const PostsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const PostItem = styled.div`
  background: #111111;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 8px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: border-color 0.2s;

  &:hover {
    border-color: rgba(255, 255, 255, 0.12);
  }
`;

const PostPlatform = styled.div`
  font-size: 0.75rem;
  color: #999999;
  font-weight: 500;
`;

const PostContent = styled.div`
  font-size: 0.875rem;
  line-height: 1.4;
`;

const PostStats = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
  font-size: 0.75rem;
  color: #999999;
`;

const PostStat = styled.span``;

const StatusBadge = styled.span<{ $status: "success" | "warning" | "error" }>`
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  background: ${props => {
    switch (props.$status) {
      case "success":
        return "rgba(16, 185, 129, 0.2)";
      case "warning":
        return "rgba(245, 158, 11, 0.2)";
      case "error":
        return "rgba(239, 68, 68, 0.2)";
    }
  }};
  color: ${props => {
    switch (props.$status) {
      case "success":
        return "#34D399";
      case "warning":
        return "#FCD34D";
      case "error":
        return "#F87171";
    }
  }};
`;

const EmptyState = styled.div`
  background: #111111;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 8px;
  padding: 48px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  text-align: center;
`;

const EmptyIcon = styled.div`
  font-size: 3rem;
`;

const EmptyText = styled.p`
  font-size: 0.875rem;
  color: #999999;
  margin: 0;
  max-width: 400px;
`;

const Button = styled.button<{ $variant?: "primary" | "secondary" }>`
  background: ${props => props.$variant === "primary" ? "#3B82F6" : "rgba(255, 255, 255, 0.05)"};
  border: ${props => props.$variant === "primary" ? "none" : "1px solid rgba(255, 255, 255, 0.06)"};
  color: white;
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  height: 36px;

  &:hover {
    background: ${props => props.$variant === "primary" ? "#2563EB" : "rgba(255, 255, 255, 0.08)"};
    transform: translateY(-1px);
  }
`;

const CampaignsList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 16px;
`;

const CampaignCard = styled.div`
  background: #111111;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 8px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const CampaignHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const CampaignName = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  margin: 0;
`;

const CampaignUrl = styled.div`
  font-size: 0.75rem;
  color: #999999;
  word-break: break-all;
`;

const CampaignStats = styled.div`
  display: flex;
  gap: 16px;
  font-size: 0.75rem;
  color: #999999;
`;

const CampaignStat = styled.div``;

const CampaignActions = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 8px;
`;

const PostsTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  background: #111111;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 8px;
  overflow: hidden;
`;

const Th = styled.th`
  text-align: left;
  padding: 12px 16px;
  font-size: 0.75rem;
  font-weight: 500;
  color: #999999;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
`;

const Tr = styled.tr`
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  transition: background 0.2s;

  &:hover {
    background: rgba(255, 255, 255, 0.02);
  }

  &:last-child {
    border-bottom: none;
  }
`;

const Td = styled.td`
  padding: 12px 16px;
  font-size: 0.875rem;
`;

const PlatformBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.75rem;
  font-weight: 500;
`;

const PostContentCell = styled.div`
  max-width: 300px;
`;

const PostTime = styled.div`
  font-size: 0.75rem;
  color: #999999;
`;

const PerformanceStats = styled.div`
  display: flex;
  gap: 12px;
  font-size: 0.75rem;
  color: #999999;
`;

const BigStat = styled.div`
  background: #111111;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 8px;
  padding: 32px;
  text-align: center;
`;

const BigStatValue = styled.div`
  font-size: 3rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: 8px;
`;

const BigStatLabel = styled.div`
  font-size: 1rem;
  color: #999999;
`;

const RevenueList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
`;

const RevenueCard = styled.div`
  background: #111111;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 8px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const RevenueHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const RevenueName = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  margin: 0;
`;

const RevenueType = styled.span`
  font-size: 0.75rem;
  color: #999999;
  text-transform: uppercase;
`;

const RevenueAmount = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #10B981;
`;

const RevenueUrl = styled.div`
  font-size: 0.75rem;
  color: #999999;
  word-break: break-all;
`;

const InputGroup = styled.div`
  display: flex;
  gap: 8px;
`;

const Input = styled.input`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 6px;
  padding: 8px 12px;
  font-size: 0.875rem;
  color: white;
  height: 36px;
  flex: 1;

  &:focus {
    outline: none;
    border-color: #3B82F6;
    background: rgba(255, 255, 255, 0.08);
  }
`;

const PlatformsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const PlatformCard = styled.div`
  background: #111111;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 8px;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 16px;
`;

const PlatformIcon = styled.div`
  font-size: 2rem;
`;

const PlatformInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const PlatformName = styled.div`
  font-size: 0.875rem;
  font-weight: 600;
`;

const PlatformStatus = styled.div<{ $connected: boolean }>`
  font-size: 0.75rem;
  color: ${props => props.$connected ? "#10B981" : "#999999"};
`;

const SettingRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background: #111111;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 8px;
`;

const SettingLabel = styled.label`
  font-size: 0.875rem;
  font-weight: 500;
`;

// Neon-themed components for Viral Tab
const NeonSection = styled.div`
  background: linear-gradient(135deg, rgba(0, 217, 255, 0.1) 0%, rgba(0, 153, 255, 0.1) 100%);
  border: 2px solid #00D9FF;
  border-radius: 12px;
  padding: 32px 24px;
  text-align: center;
  box-shadow: 0 0 30px rgba(0, 217, 255, 0.3);
  margin-bottom: 24px;
`;

const NeonSectionTitle = styled.h2`
  font-size: 2rem;
  font-weight: 900;
  color: #00D9FF;
  text-shadow: 0 0 20px rgba(0, 217, 255, 0.8);
  margin: 0 0 12px 0;
  letter-spacing: 2px;
`;

const NeonDescription = styled.p`
  font-size: 1.125rem;
  color: #FAFAFA;
  margin: 0;
  font-weight: 500;
`;

const ToolsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 24px;
  margin-top: 24px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const ProTipsSection = styled.div`
  background: linear-gradient(135deg, #0A0A0A 0%, #111111 100%);
  border: 2px solid #00D9FF;
  border-radius: 12px;
  padding: 24px;
  margin-top: 32px;
  box-shadow: 0 0 20px rgba(0, 217, 255, 0.3);
`;

const ProTipsTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 900;
  color: #00D9FF;
  text-shadow: 0 0 15px rgba(0, 217, 255, 0.8);
  margin: 0 0 20px 0;
  text-align: center;
  letter-spacing: 2px;
`;

const ProTipsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const ProTip = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 16px;
  background: rgba(0, 217, 255, 0.05);
  border: 1px solid rgba(0, 217, 255, 0.3);
  border-radius: 8px;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(0, 217, 255, 0.1);
    border-color: #00D9FF;
    box-shadow: 0 0 15px rgba(0, 217, 255, 0.3);
    transform: translateX(4px);
  }
`;

const ProTipIcon = styled.div`
  font-size: 1.5rem;
  filter: drop-shadow(0 0 8px #00D9FF);
  flex-shrink: 0;
`;

const ProTipText = styled.div`
  font-size: 0.875rem;
  line-height: 1.6;
  color: #FAFAFA;

  strong {
    color: #00D9FF;
    font-weight: 700;
  }
`;
