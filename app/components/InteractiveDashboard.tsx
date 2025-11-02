"use client";

import { useState } from "react";
import styled from "styled-components";
import {
  CampaignModal,
  PostModal,
  InfluencerModal,
  RevenueModal,
  PlatformModal,
} from "./Modals";


interface Campaign {
  id: number;
  name: string;
  targetUrl: string;
  postsPerDay: number;
  dmsPerDay: number;
}

interface CampaignData {
  name: string;
  targetUrl: string;
  postsPerDay: number;
  dmsPerDay: number;
}

interface PostData {
  campaignId: number | null;
  platform: string;
  content: string;
  scheduledAt: string;
}

interface InfluencerData {
  platform: string;
  username: string;
  handle: string;
  followers: number | null;
}

interface RevenueData {
  name: string;
  type: string;
  url: string | null;
  revenue: number;
}

interface PlatformData {
  platform: string;
  accessToken: string;
  username: string;
}

export function InteractiveCampaigns() {
  const [showModal, setShowModal] = useState(false);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(false);

  const handleCreateCampaign = async (data: CampaignData) => {
    setLoading(true);
    try {
      const response = await fetch("/api/campaigns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const result = await response.json();
        setCampaigns([...campaigns, result.campaign]);
        alert("✅ Campaign created successfully! Your traffic bot is now active!");
      } else {
        alert("❌ Failed to create campaign. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("❌ Error creating campaign");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <NeonButton onClick={() => setShowModal(true)} disabled={loading}>
        <ButtonGlow />
        {loading ? "⏳ Creating..." : "🚀 CREATE CAMPAIGN"}
      </NeonButton>

      <CampaignModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleCreateCampaign}
      />
    </>
  );
}

export function InteractivePosts({ campaigns }: { campaigns: Campaign[] }) {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSchedulePost = async (data: PostData) => {
    setLoading(true);
    try {
      const response = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        alert("✅ Post scheduled successfully! It will go live at the scheduled time.");
        setShowModal(false);
      } else {
        alert("❌ Failed to schedule post. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("❌ Error scheduling post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <NeonButton onClick={() => setShowModal(true)} disabled={loading}>
        <ButtonGlow />
        {loading ? "⏳ Scheduling..." : "📝 SCHEDULE POST"}
      </NeonButton>

      <PostModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleSchedulePost}
        campaigns={campaigns}
      />
    </>
  );
}

export function InteractiveInfluencers() {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAddInfluencer = async (data: InfluencerData) => {
    setLoading(true);
    try {
      const response = await fetch("/api/influencers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        alert("✅ Influencer added! The bot will start sending DMs automatically.");
        setShowModal(false);
      } else {
        alert("❌ Failed to add influencer. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("❌ Error adding influencer");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <NeonButton onClick={() => setShowModal(true)} disabled={loading}>
        <ButtonGlow />
        {loading ? "⏳ Adding..." : "👥 ADD INFLUENCER"}
      </NeonButton>

      <InfluencerModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleAddInfluencer}
      />
    </>
  );
}

export function InteractiveRevenue() {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAddStream = async (data: RevenueData) => {
    setLoading(true);
    try {
      const response = await fetch("/api/revenue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        alert("✅ Revenue stream added successfully!");
        setShowModal(false);
      } else {
        alert("❌ Failed to add revenue stream. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("❌ Error adding revenue stream");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <NeonButton onClick={() => setShowModal(true)} disabled={loading}>
        <ButtonGlow />
        {loading ? "⏳ Adding..." : "💰 ADD REVENUE STREAM"}
      </NeonButton>

      <RevenueModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleAddStream}
      />
    </>
  );
}

export function InteractivePlatforms() {
  const [showModal, setShowModal] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState("");
  const [loading, setLoading] = useState(false);

  const handleConnect = (platform: string) => {
    setSelectedPlatform(platform);
    setShowModal(true);
  };

  const handleSubmitConnection = async (data: PlatformData) => {
    setLoading(true);
    try {
      const response = await fetch("/api/platforms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        alert(`✅ ${data.platform} connected successfully! You can now start posting.`);
        setShowModal(false);
        window.location.reload();
      } else {
        alert("❌ Failed to connect platform. Please check your credentials.");
      }
    } catch (error) {
      console.error(error);
      alert("❌ Error connecting platform");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PlatformButtons>
        <PlatformButton onClick={() => handleConnect("twitter")}>
          🐦 Connect Twitter
        </PlatformButton>
        <PlatformButton onClick={() => handleConnect("instagram")}>
          📷 Connect Instagram
        </PlatformButton>
        <PlatformButton onClick={() => handleConnect("tiktok")}>
          🎵 Connect TikTok
        </PlatformButton>
      </PlatformButtons>

      {showModal && (
        <PlatformModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          onSubmit={handleSubmitConnection}
          platform={selectedPlatform}
        />
      )}
    </>
  );
}

export function InteractiveLandingPage({ currentUrl }: { currentUrl: string | null }) {
  const [url, setUrl] = useState(currentUrl || "");
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ landingPageUrl: url }),
      });

      if (response.ok) {
        alert("✅ Landing page URL saved! All your posts will now link here.");
        window.location.reload();
      } else {
        alert("❌ Failed to save URL. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("❌ Error saving URL");
    } finally {
      setLoading(false);
    }
  };

  return (
    <LandingPageForm>
      <NeonInput
        type="url"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://your-landing-page.com"
      />
      <NeonButton onClick={handleSave} disabled={!url || loading}>
        <ButtonGlow />
        {loading ? "⏳ Saving..." : "💾 SAVE URL"}
      </NeonButton>
    </LandingPageForm>
  );
}

// Styled Components
const NeonButton = styled.button`
  position: relative;
  background: linear-gradient(135deg, #00D9FF 0%, #0099FF 100%);
  border: none;
  color: #000;
  padding: 14px 24px;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 1px;
  cursor: pointer;
  transition: all 0.3s ease;
  overflow: hidden;
  box-shadow: 0 0 30px rgba(0, 217, 255, 0.6);

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 0 40px rgba(0, 217, 255, 0.9);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const ButtonGlow = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, transparent 0%, rgba(0, 217, 255, 0.2) 50%, transparent 100%);
  opacity: 0;
  transition: opacity 0.3s ease;

  ${NeonButton}:hover:not(:disabled) & {
    opacity: 1;
  }
`;

const PlatformButtons = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const PlatformButton = styled.button`
  background: rgba(0, 217, 255, 0.1);
  border: 2px solid rgba(0, 217, 255, 0.5);
  color: #00D9FF;
  padding: 14px 24px;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(0, 217, 255, 0.2);
    border-color: #00D9FF;
    box-shadow: 0 0 20px rgba(0, 217, 255, 0.4);
    transform: translateX(4px);
  }
`;

const LandingPageForm = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

const NeonInput = styled.input`
  flex: 1;
  background: rgba(0, 217, 255, 0.05);
  border: 2px solid rgba(0, 217, 255, 0.3);
  border-radius: 8px;
  padding: 12px;
  font-size: 0.875rem;
  color: #FAFAFA;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #00D9FF;
    background: rgba(0, 217, 255, 0.1);
    box-shadow: 0 0 20px rgba(0, 217, 255, 0.3);
  }

  &::placeholder {
    color: rgba(0, 217, 255, 0.5);
  }
`;
