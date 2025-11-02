"use client";

import { useState } from "react";
import styled from "styled-components";

interface Campaign {
  id?: number;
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
  id?: number;
}

// Campaign Modal
export function CampaignModal({
  isOpen,
  onClose,
  onSubmit,
  campaign = null,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CampaignData) => void;
  campaign?: Campaign | null;
}) {
  const [name, setName] = useState(campaign?.name || "");
  const [targetUrl, setTargetUrl] = useState(campaign?.targetUrl || "");
  const [postsPerDay, setPostsPerDay] = useState(campaign?.postsPerDay || 3);
  const [dmsPerDay, setDmsPerDay] = useState(campaign?.dmsPerDay || 6);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ name, targetUrl, postsPerDay, dmsPerDay, id: campaign?.id });
    onClose();
  };

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>{campaign ? "Edit Campaign" : "Create Campaign"}</ModalTitle>
          <CloseButton onClick={onClose}>×</CloseButton>
        </ModalHeader>
        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label>Campaign Name</Label>
            <Input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="My Traffic Campaign"
              required
            />
          </FormGroup>
          <FormGroup>
            <Label>Target Landing Page URL</Label>
            <Input
              type="url"
              value={targetUrl}
              onChange={(e) => setTargetUrl(e.target.value)}
              placeholder="https://your-landing-page.com"
              required
            />
          </FormGroup>
          <FormRow>
            <FormGroup>
              <Label>Posts per Day (per platform)</Label>
              <Input
                type="number"
                value={postsPerDay}
                onChange={(e) => setPostsPerDay(parseInt(e.target.value))}
                min="1"
                max="10"
                required
              />
            </FormGroup>
            <FormGroup>
              <Label>DMs per Day (per platform)</Label>
              <Input
                type="number"
                value={dmsPerDay}
                onChange={(e) => setDmsPerDay(parseInt(e.target.value))}
                min="1"
                max="10"
                required
              />
            </FormGroup>
          </FormRow>
          <FormActions>
            <Button type="button" onClick={onClose} $variant="secondary">
              Cancel
            </Button>
            <Button type="submit" $variant="primary">
              {campaign ? "Update Campaign" : "Create Campaign"}
            </Button>
          </FormActions>
        </Form>
      </ModalContent>
    </ModalOverlay>
  );
}

interface PostData {
  campaignId: number | null;
  platform: string;
  content: string;
  scheduledAt: string;
}

interface CampaignSimple {
  id: number;
  name: string;
}

// Post Modal
export function PostModal({
  isOpen,
  onClose,
  onSubmit,
  campaigns,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: PostData) => void;
  campaigns: CampaignSimple[];
}) {
  const [campaignId, setCampaignId] = useState("");
  const [platform, setPlatform] = useState("twitter");
  const [content, setContent] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      campaignId: campaignId ? parseInt(campaignId) : null,
      platform,
      content,
      scheduledAt,
    });
    onClose();
  };

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>Schedule Post</ModalTitle>
          <CloseButton onClick={onClose}>×</CloseButton>
        </ModalHeader>
        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label>Campaign (Optional)</Label>
            <Select value={campaignId} onChange={(e) => setCampaignId(e.target.value)}>
              <option value="">No Campaign</option>
              {campaigns.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </Select>
          </FormGroup>
          <FormGroup>
            <Label>Platform</Label>
            <Select value={platform} onChange={(e) => setPlatform(e.target.value)} required>
              <option value="twitter">Twitter / X</option>
              <option value="instagram">Instagram</option>
              <option value="tiktok">TikTok</option>
            </Select>
          </FormGroup>
          <FormGroup>
            <Label>Content</Label>
            <Textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your post content..."
              rows={5}
              required
            />
            <CharCount>{content.length} characters</CharCount>
          </FormGroup>
          <FormGroup>
            <Label>Schedule Date & Time</Label>
            <Input
              type="datetime-local"
              value={scheduledAt}
              onChange={(e) => setScheduledAt(e.target.value)}
              required
            />
          </FormGroup>
          <FormActions>
            <Button type="button" onClick={onClose} $variant="secondary">
              Cancel
            </Button>
            <Button type="submit" $variant="primary">
              Schedule Post
            </Button>
          </FormActions>
        </Form>
      </ModalContent>
    </ModalOverlay>
  );
}

interface InfluencerData {
  platform: string;
  username: string;
  handle: string;
  followers: number | null;
}

// Influencer Modal
export function InfluencerModal({
  isOpen,
  onClose,
  onSubmit,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: InfluencerData) => void;
}) {
  const [platform, setPlatform] = useState("twitter");
  const [username, setUsername] = useState("");
  const [handle, setHandle] = useState("");
  const [followers, setFollowers] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      platform,
      username,
      handle,
      followers: followers ? parseInt(followers) : null,
    });
    onClose();
  };

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>Add Influencer</ModalTitle>
          <CloseButton onClick={onClose}>×</CloseButton>
        </ModalHeader>
        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label>Platform</Label>
            <Select value={platform} onChange={(e) => setPlatform(e.target.value)} required>
              <option value="twitter">Twitter / X</option>
              <option value="instagram">Instagram</option>
              <option value="tiktok">TikTok</option>
            </Select>
          </FormGroup>
          <FormGroup>
            <Label>Username</Label>
            <Input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Display name"
              required
            />
          </FormGroup>
          <FormGroup>
            <Label>Handle</Label>
            <Input
              type="text"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              placeholder="@handle"
              required
            />
          </FormGroup>
          <FormGroup>
            <Label>Followers (Optional)</Label>
            <Input
              type="number"
              value={followers}
              onChange={(e) => setFollowers(e.target.value)}
              placeholder="10000"
            />
          </FormGroup>
          <FormActions>
            <Button type="button" onClick={onClose} $variant="secondary">
              Cancel
            </Button>
            <Button type="submit" $variant="primary">
              Add Influencer
            </Button>
          </FormActions>
        </Form>
      </ModalContent>
    </ModalOverlay>
  );
}

interface RevenueData {
  name: string;
  type: string;
  url: string | null;
  revenue: number;
}

// Revenue Stream Modal
export function RevenueModal({
  isOpen,
  onClose,
  onSubmit,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: RevenueData) => void;
}) {
  const [name, setName] = useState("");
  const [type, setType] = useState("affiliate");
  const [url, setUrl] = useState("");
  const [revenue, setRevenue] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      name,
      type,
      url: url || null,
      revenue: revenue ? parseFloat(revenue) : 0,
    });
    onClose();
  };

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>Add Revenue Stream</ModalTitle>
          <CloseButton onClick={onClose}>×</CloseButton>
        </ModalHeader>
        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label>Revenue Stream Name</Label>
            <Input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="My Affiliate Link"
              required
            />
          </FormGroup>
          <FormGroup>
            <Label>Type</Label>
            <Select value={type} onChange={(e) => setType(e.target.value)} required>
              <option value="affiliate">Affiliate</option>
              <option value="product">Product</option>
              <option value="service">Service</option>
              <option value="subscription">Subscription</option>
            </Select>
          </FormGroup>
          <FormGroup>
            <Label>URL (Optional)</Label>
            <Input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://..."
            />
          </FormGroup>
          <FormGroup>
            <Label>Initial Revenue (Optional)</Label>
            <Input
              type="number"
              step="0.01"
              value={revenue}
              onChange={(e) => setRevenue(e.target.value)}
              placeholder="0.00"
            />
          </FormGroup>
          <FormActions>
            <Button type="button" onClick={onClose} $variant="secondary">
              Cancel
            </Button>
            <Button type="submit" $variant="primary">
              Add Stream
            </Button>
          </FormActions>
        </Form>
      </ModalContent>
    </ModalOverlay>
  );
}

interface PlatformData {
  platform: string;
  accessToken: string;
  username: string;
}

// Platform Connection Modal
export function PlatformModal({
  isOpen,
  onClose,
  onSubmit,
  platform,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: PlatformData) => void;
  platform: string;
}) {
  const [accessToken, setAccessToken] = useState("");
  const [username, setUsername] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      platform,
      accessToken,
      username,
    });
    onClose();
  };

  const platformNames: { [key: string]: string } = {
    twitter: "Twitter / X",
    instagram: "Instagram",
    tiktok: "TikTok",
  };

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>Connect {platformNames[platform]}</ModalTitle>
          <CloseButton onClick={onClose}>×</CloseButton>
        </ModalHeader>
        <Form onSubmit={handleSubmit}>
          <InfoBox>
            <InfoIcon>ℹ️</InfoIcon>
            <InfoText>
              To connect your {platformNames[platform]} account, you&apos;ll need an API access token.
              Visit the developer portal for {platformNames[platform]} to generate one.
            </InfoText>
          </InfoBox>
          <FormGroup>
            <Label>Username</Label>
            <Input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="@yourusername"
              required
            />
          </FormGroup>
          <FormGroup>
            <Label>API Access Token</Label>
            <Input
              type="password"
              value={accessToken}
              onChange={(e) => setAccessToken(e.target.value)}
              placeholder="Enter your API token"
              required
            />
          </FormGroup>
          <FormActions>
            <Button type="button" onClick={onClose} $variant="secondary">
              Cancel
            </Button>
            <Button type="submit" $variant="primary">
              Connect Platform
            </Button>
          </FormActions>
        </Form>
      </ModalContent>
    </ModalOverlay>
  );
}

// Styled Components
const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 16px;
`;

const ModalContent = styled.div`
  background: #111111;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 12px;
  width: 100%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
`;

const ModalTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  color: #999999;
  font-size: 2rem;
  cursor: pointer;
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  transition: all 0.2s;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    color: white;
  }
`;

const Form = styled.form`
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
`;

const Label = styled.label`
  font-size: 0.875rem;
  font-weight: 500;
  color: #FAFAFA;
`;

const Input = styled.input`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 6px;
  padding: 10px 12px;
  font-size: 0.875rem;
  color: white;
  height: 40px;

  &:focus {
    outline: none;
    border-color: #3B82F6;
    background: rgba(255, 255, 255, 0.08);
  }
`;

const Select = styled.select`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 6px;
  padding: 10px 12px;
  font-size: 0.875rem;
  color: white;
  height: 40px;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: #3B82F6;
    background: rgba(255, 255, 255, 0.08);
  }

  option {
    background: #1A1A1A;
    color: white;
  }
`;

const Textarea = styled.textarea`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 6px;
  padding: 10px 12px;
  font-size: 0.875rem;
  color: white;
  resize: vertical;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: #3B82F6;
    background: rgba(255, 255, 255, 0.08);
  }
`;

const CharCount = styled.div`
  font-size: 0.75rem;
  color: #999999;
  text-align: right;
`;

const FormActions = styled.div`
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 8px;
`;

const Button = styled.button<{ $variant?: "primary" | "secondary" }>`
  background: ${(props) =>
    props.$variant === "primary" ? "#3B82F6" : "rgba(255, 255, 255, 0.05)"};
  border: ${(props) =>
    props.$variant === "primary" ? "none" : "1px solid rgba(255, 255, 255, 0.06)"};
  color: white;
  padding: 10px 20px;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  height: 40px;

  &:hover {
    background: ${(props) =>
      props.$variant === "primary" ? "#2563EB" : "rgba(255, 255, 255, 0.08)"};
    transform: translateY(-1px);
  }
`;

const InfoBox = styled.div`
  background: rgba(59, 130, 246, 0.1);
  border: 1px solid rgba(59, 130, 246, 0.3);
  border-radius: 6px;
  padding: 12px;
  display: flex;
  gap: 12px;
`;

const InfoIcon = styled.div`
  font-size: 1.25rem;
`;

const InfoText = styled.p`
  font-size: 0.875rem;
  color: #FAFAFA;
  margin: 0;
  line-height: 1.5;
`;
