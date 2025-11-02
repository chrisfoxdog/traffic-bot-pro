"use client";

import { useState } from "react";
import styled, { keyframes } from "styled-components";
import {
  generateViralContent,
  generateViralHashtags,
  predictViralPotential,
  VIRAL_HOOKS,
  getBestPostingTimes,
  scoreInfluencer,
  generatePersonalizedDM,
  calculateGrowthMetrics,
} from "@/lib/viral-engine";

// Viral Content Generator Component
export function ViralContentGenerator({ onGenerate }: { onGenerate: (content: string) => void }) {
  const [topic, setTopic] = useState("");
  const [hookType, setHookType] = useState<keyof typeof VIRAL_HOOKS>("valueProposition");
  const [platform, setPlatform] = useState("twitter");
  const [generatedContent, setGeneratedContent] = useState("");
  const [viralScore, setViralScore] = useState<{
    score: number;
    factors: Array<{ name: string; score: number; reason: string }>;
    suggestions: string[];
  } | null>(null);

  const handleGenerate = () => {
    const content = generateViralContent({
      topic,
      hookType,
      platform,
      targetUrl: "YOUR_LINK_HERE",
    });
    setGeneratedContent(content);

    const score = predictViralPotential(content);
    setViralScore(score);
  };

  const handleUseContent = () => {
    if (generatedContent) {
      onGenerate(generatedContent);
    }
  };

  return (
    <ViralCard>
      <CardHeader>
        <CardIcon>🚀</CardIcon>
        <CardTitle>AI Viral Content Generator</CardTitle>
        <NeonBadge>EXPLOSIVE</NeonBadge>
      </CardHeader>

      <CardContent>
        <FormGroup>
          <Label>Your Topic/Niche</Label>
          <NeonInput
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., make money online, fitness, crypto"
          />
        </FormGroup>

        <FormRow>
          <FormGroup>
            <Label>Hook Type</Label>
            <NeonSelect value={hookType} onChange={(e) => setHookType(e.target.value as keyof typeof VIRAL_HOOKS)}>
              <option value="valueProposition">Value Proposition 💰</option>
              <option value="curiosity">Curiosity Gap 🤔</option>
              <option value="urgency">Urgency ⚡</option>
              <option value="social_proof">Social Proof 👥</option>
              <option value="controversy">Controversy 🔥</option>
              <option value="storytelling">Storytelling 📖</option>
            </NeonSelect>
          </FormGroup>

          <FormGroup>
            <Label>Platform</Label>
            <NeonSelect value={platform} onChange={(e) => setPlatform(e.target.value)}>
              <option value="twitter">Twitter / X 🐦</option>
              <option value="instagram">Instagram 📷</option>
              <option value="tiktok">TikTok 🎵</option>
            </NeonSelect>
          </FormGroup>
        </FormRow>

        <NeonButton onClick={handleGenerate} disabled={!topic}>
          <ButtonGlow />
          ⚡ GENERATE VIRAL CONTENT
        </NeonButton>

        {generatedContent && (
          <>
            <ContentPreview>
              <PreviewLabel>Generated Content:</PreviewLabel>
              <ContentText>{generatedContent}</ContentText>
            </ContentPreview>

            {viralScore && (
              <ViralScoreCard>
                <ScoreHeader>
                  <ScoreLabel>Viral Potential Score</ScoreLabel>
                  <ScoreValue $score={viralScore.score}>
                    {viralScore.score}%
                    {viralScore.score >= 75 && " 🔥"}
                    {viralScore.score >= 90 && "🔥"}
                  </ScoreValue>
                </ScoreHeader>

                <FactorsList>
                  {viralScore.factors.map((factor, idx: number) => (
                    <FactorItem key={idx}>
                      <FactorName>{factor.name}</FactorName>
                      <FactorBar>
                        <FactorProgress $score={factor.score} />
                      </FactorBar>
                      <FactorScore>{factor.score}%</FactorScore>
                    </FactorItem>
                  ))}
                </FactorsList>

                {viralScore.suggestions.length > 0 && (
                  <SuggestionsList>
                    <SuggestionsTitle>💡 Optimization Tips:</SuggestionsTitle>
                    {viralScore.suggestions.map((suggestion: string, idx: number) => (
                      <SuggestionItem key={idx}>• {suggestion}</SuggestionItem>
                    ))}
                  </SuggestionsList>
                )}
              </ViralScoreCard>
            )}

            <ActionRow>
              <NeonButton onClick={handleUseContent} $variant="success">
                ✅ USE THIS CONTENT
              </NeonButton>
              <SecondaryButton onClick={handleGenerate}>
                🔄 GENERATE ANOTHER
              </SecondaryButton>
            </ActionRow>
          </>
        )}
      </CardContent>
    </ViralCard>
  );
}

// Hashtag Optimizer Component
export function HashtagOptimizer({ topic, platform }: { topic: string; platform: string }) {
  const hashtags = generateViralHashtags(topic, platform);

  return (
    <ViralCard>
      <CardHeader>
        <CardIcon>#️⃣</CardIcon>
        <CardTitle>Viral Hashtag Generator</CardTitle>
        <NeonBadge>TRENDING</NeonBadge>
      </CardHeader>

      <CardContent>
        <HashtagGrid>
          {hashtags.map((tag, idx) => (
            <HashtagPill key={idx} onClick={() => navigator.clipboard.writeText(tag)}>
              <HashtagGlow />
              {tag}
            </HashtagPill>
          ))}
        </HashtagGrid>
        <HashtagHint>💡 Click any hashtag to copy</HashtagHint>
      </CardContent>
    </ViralCard>
  );
}

// Growth Dashboard Component
export function GrowthDashboard({
  currentFollowers,
  previousFollowers,
  totalEngagement,
  totalPosts,
}: {
  currentFollowers: number;
  previousFollowers: number;
  totalEngagement: number;
  totalPosts: number;
}) {
  const metrics = calculateGrowthMetrics({
    currentFollowers,
    previousFollowers,
    totalEngagement,
    totalPosts,
    daysActive: 30,
  });

  return (
    <ViralCard>
      <CardHeader>
        <CardIcon>📈</CardIcon>
        <CardTitle>Growth Hacking Metrics</CardTitle>
        <NeonBadge>LIVE</NeonBadge>
      </CardHeader>

      <CardContent>
        <MetricsGrid>
          <MetricBox>
            <MetricIcon>🚀</MetricIcon>
            <MetricValue $neon>{metrics.followerGrowthRate.toFixed(1)}%</MetricValue>
            <MetricLabel>Growth Rate</MetricLabel>
          </MetricBox>

          <MetricBox>
            <MetricIcon>⚡</MetricIcon>
            <MetricValue $neon>{metrics.avgEngagementRate.toFixed(2)}%</MetricValue>
            <MetricLabel>Engagement Rate</MetricLabel>
          </MetricBox>

          <MetricBox>
            <MetricIcon>🎯</MetricIcon>
            <MetricValue $neon>{metrics.growthProjection30Days.toLocaleString()}</MetricValue>
            <MetricLabel>30-Day Projection</MetricLabel>
          </MetricBox>

          <MetricBox>
            <MetricIcon>🔥</MetricIcon>
            <MetricValue $neon>{metrics.viralityScore}</MetricValue>
            <MetricLabel>Virality Score</MetricLabel>
          </MetricBox>
        </MetricsGrid>

        <ViralityMeter>
          <MeterLabel>VIRALITY LEVEL</MeterLabel>
          <MeterBar>
            <MeterFill $percentage={metrics.viralityScore} />
          </MeterBar>
          <MeterText>
            {metrics.viralityScore >= 80 && "🔥 ON FIRE! 🔥"}
            {metrics.viralityScore >= 60 && metrics.viralityScore < 80 && "⚡ HEATING UP ⚡"}
            {metrics.viralityScore >= 40 && metrics.viralityScore < 60 && "📈 GROWING"}
            {metrics.viralityScore < 40 && "🌱 BUILDING MOMENTUM"}
          </MeterText>
        </ViralityMeter>
      </CardContent>
    </ViralCard>
  );
}

// Smart Scheduling Component
export function SmartScheduler({ platform }: { platform: string }) {
  const bestTimes = getBestPostingTimes(platform).slice(0, 5);

  return (
    <ViralCard>
      <CardHeader>
        <CardIcon>⏰</CardIcon>
        <CardTitle>Peak Engagement Times</CardTitle>
        <NeonBadge>OPTIMIZED</NeonBadge>
      </CardHeader>

      <CardContent>
        <TimesList>
          {bestTimes.map((time, idx) => (
            <TimeItem key={idx}>
              <TimeIcon>⚡</TimeIcon>
              <TimeInfo>
                <TimeDate>{time.toLocaleDateString()}</TimeDate>
                <TimeHour>
                  {time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </TimeHour>
              </TimeInfo>
              <TimeBadge>PEAK</TimeBadge>
            </TimeItem>
          ))}
        </TimesList>
      </CardContent>
    </ViralCard>
  );
}

// Influencer Scorer Component
export function InfluencerScorer({
  followers,
  engagementRate,
  isVerified,
}: {
  followers: number;
  engagementRate: number;
  isVerified: boolean;
}) {
  const score = scoreInfluencer({ followers, avgEngagementRate: engagementRate, isVerified });

  return (
    <ScoreDisplay>
      <ScoreTier $tier={score.tier}>{score.tier}</ScoreTier>
      <ScoreDetails>
        <ScoreRow>
          <span>Influence Score:</span>
          <ScoreValue $score={score.score} $neon>{score.score}/100</ScoreValue>
        </ScoreRow>
        <ScoreRow>
          <span>Est. Reach:</span>
          <ScoreValue $score={0} $neon>{score.estimatedReach.toLocaleString()}</ScoreValue>
        </ScoreRow>
        <ScoreRow>
          <span>DM Priority:</span>
          <PriorityBadge $priority={score.dmPriority}>
            {score.dmPriority.toUpperCase()}
          </PriorityBadge>
        </ScoreRow>
      </ScoreDetails>
    </ScoreDisplay>
  );
}

// DM Generator Component
export function DMGenerator({
  influencerName,
  platform,
  onGenerate,
}: {
  influencerName: string;
  platform: string;
  onGenerate: (dm: string) => void;
}) {
  const [offer, setOffer] = useState("");
  const [generatedDM, setGeneratedDM] = useState("");

  const handleGenerate = () => {
    const dm = generatePersonalizedDM({
      influencerName,
      platform,
      yourOffer: offer,
    });
    setGeneratedDM(dm);
  };

  return (
    <ViralCard>
      <CardHeader>
        <CardIcon>💬</CardIcon>
        <CardTitle>Personalized DM Generator</CardTitle>
        <NeonBadge>AUTO</NeonBadge>
      </CardHeader>

      <CardContent>
        <FormGroup>
          <Label>Your Offer/Value Proposition</Label>
          <NeonInput
            type="text"
            value={offer}
            onChange={(e) => setOffer(e.target.value)}
            placeholder="e.g., a free course that could 10x their engagement"
          />
        </FormGroup>

        <NeonButton onClick={handleGenerate} disabled={!offer}>
          <ButtonGlow />
          ⚡ GENERATE PERSONALIZED DM
        </NeonButton>

        {generatedDM && (
          <>
            <ContentPreview>
              <PreviewLabel>Generated DM:</PreviewLabel>
              <ContentText>{generatedDM}</ContentText>
            </ContentPreview>

            <NeonButton onClick={() => onGenerate(generatedDM)} $variant="success">
              📨 SEND THIS DM
            </NeonButton>
          </>
        )}
      </CardContent>
    </ViralCard>
  );
}

// Neon glow animation
const neonGlow = keyframes`
  0%, 100% {
    box-shadow: 0 0 5px #00D9FF,
                0 0 10px #00D9FF,
                0 0 20px #00D9FF,
                0 0 40px #00D9FF;
  }
  50% {
    box-shadow: 0 0 10px #00D9FF,
                0 0 20px #00D9FF,
                0 0 40px #00D9FF,
                0 0 80px #00D9FF;
  }
`;

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
`;

// Styled Components with NEON BLUE
const ViralCard = styled.div`
  background: linear-gradient(135deg, #0A0A0A 0%, #111111 100%);
  border: 2px solid #00D9FF;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 0 20px rgba(0, 217, 255, 0.3),
              inset 0 0 20px rgba(0, 217, 255, 0.05);
  animation: ${neonGlow} 3s ease-in-out infinite;
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
`;

const CardIcon = styled.div`
  font-size: 2rem;
  filter: drop-shadow(0 0 10px #00D9FF);
`;

const CardTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  margin: 0;
  color: #00D9FF;
  text-shadow: 0 0 10px rgba(0, 217, 255, 0.5);
  flex: 1;
`;

const NeonBadge = styled.span`
  background: linear-gradient(135deg, #00D9FF 0%, #0099FF 100%);
  color: #000;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 1px;
  box-shadow: 0 0 15px rgba(0, 217, 255, 0.8);
  animation: ${pulse} 2s ease-in-out infinite;
`;

const CardContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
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
  font-weight: 600;
  color: #00D9FF;
  text-shadow: 0 0 5px rgba(0, 217, 255, 0.5);
`;

const NeonInput = styled.input`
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

const NeonSelect = styled.select`
  background: rgba(0, 217, 255, 0.05);
  border: 2px solid rgba(0, 217, 255, 0.3);
  border-radius: 8px;
  padding: 12px;
  font-size: 0.875rem;
  color: #FAFAFA;
  cursor: pointer;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #00D9FF;
    background: rgba(0, 217, 255, 0.1);
    box-shadow: 0 0 20px rgba(0, 217, 255, 0.3);
  }

  option {
    background: #1A1A1A;
    color: #FAFAFA;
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
`;

const NeonButton = styled.button<{ $variant?: "success" }>`
  position: relative;
  background: ${(props) =>
    props.$variant === "success"
      ? "linear-gradient(135deg, #00FF88 0%, #00D9FF 100%)"
      : "linear-gradient(135deg, #00D9FF 0%, #0099FF 100%)"};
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

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 0 40px rgba(0, 217, 255, 0.9);

    ${ButtonGlow} {
      opacity: 1;
    }
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const SecondaryButton = styled.button`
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
  }
`;

const ContentPreview = styled.div`
  background: rgba(0, 217, 255, 0.05);
  border: 2px solid rgba(0, 217, 255, 0.3);
  border-radius: 8px;
  padding: 16px;
  margin-top: 16px;
`;

const PreviewLabel = styled.div`
  font-size: 0.75rem;
  font-weight: 700;
  color: #00D9FF;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 12px;
`;

const ContentText = styled.div`
  font-size: 0.875rem;
  color: #FAFAFA;
  line-height: 1.6;
  white-space: pre-wrap;
`;

const ViralScoreCard = styled.div`
  background: linear-gradient(135deg, rgba(0, 217, 255, 0.1) 0%, rgba(0, 153, 255, 0.1) 100%);
  border: 2px solid rgba(0, 217, 255, 0.5);
  border-radius: 12px;
  padding: 20px;
  margin-top: 20px;
`;

const ScoreHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

const ScoreLabel = styled.div`
  font-size: 1rem;
  font-weight: 700;
  color: #00D9FF;
  text-shadow: 0 0 10px rgba(0, 217, 255, 0.5);
`;

const ScoreValue = styled.div<{ $score: number; $neon?: boolean }>`
  font-size: 2rem;
  font-weight: 900;
  color: ${(props) =>
    props.$neon
      ? "#00D9FF"
      : props.$score >= 75
      ? "#00FF88"
      : props.$score >= 50
      ? "#FFD700"
      : "#FF6B6B"};
  text-shadow: ${(props) =>
    props.$neon
      ? "0 0 20px rgba(0, 217, 255, 0.8)"
      : props.$score >= 75
      ? "0 0 20px rgba(0, 255, 136, 0.8)"
      : props.$score >= 50
      ? "0 0 20px rgba(255, 215, 0, 0.8)"
      : "0 0 20px rgba(255, 107, 107, 0.8)"};
`;

const FactorsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const FactorItem = styled.div`
  display: grid;
  grid-template-columns: 120px 1fr 60px;
  align-items: center;
  gap: 12px;
`;

const FactorName = styled.div`
  font-size: 0.75rem;
  font-weight: 600;
  color: #00D9FF;
`;

const FactorBar = styled.div`
  height: 8px;
  background: rgba(0, 217, 255, 0.1);
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid rgba(0, 217, 255, 0.3);
`;

const FactorProgress = styled.div<{ $score: number }>`
  height: 100%;
  width: ${(props) => props.$score}%;
  background: linear-gradient(90deg, #00D9FF 0%, #00FF88 100%);
  box-shadow: 0 0 10px rgba(0, 217, 255, 0.6);
  transition: width 0.5s ease;
`;

const FactorScore = styled.div`
  font-size: 0.875rem;
  font-weight: 700;
  color: #00D9FF;
  text-align: right;
`;

const SuggestionsList = styled.div`
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid rgba(0, 217, 255, 0.3);
`;

const SuggestionsTitle = styled.div`
  font-size: 0.875rem;
  font-weight: 700;
  color: #00D9FF;
  margin-bottom: 8px;
`;

const SuggestionItem = styled.div`
  font-size: 0.75rem;
  color: #FAFAFA;
  margin-bottom: 4px;
  padding-left: 8px;
`;

const ActionRow = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 16px;
`;

const HashtagGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const HashtagPill = styled.button`
  position: relative;
  background: rgba(0, 217, 255, 0.1);
  border: 1px solid rgba(0, 217, 255, 0.5);
  color: #00D9FF;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  overflow: hidden;

  &:hover {
    background: rgba(0, 217, 255, 0.2);
    border-color: #00D9FF;
    box-shadow: 0 0 15px rgba(0, 217, 255, 0.6);
    transform: translateY(-2px);
  }
`;

const HashtagGlow = styled.div`
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent 0%, rgba(0, 217, 255, 0.5) 50%, transparent 100%);
  transition: left 0.5s ease;

  ${HashtagPill}:hover & {
    left: 100%;
  }
`;

const HashtagHint = styled.div`
  font-size: 0.75rem;
  color: rgba(0, 217, 255, 0.7);
  text-align: center;
  margin-top: 12px;
`;

const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
`;

const MetricBox = styled.div`
  background: rgba(0, 217, 255, 0.05);
  border: 2px solid rgba(0, 217, 255, 0.3);
  border-radius: 12px;
  padding: 20px;
  text-align: center;
  transition: all 0.3s ease;

  &:hover {
    border-color: #00D9FF;
    box-shadow: 0 0 25px rgba(0, 217, 255, 0.4);
    transform: translateY(-4px);
  }
`;

const MetricIcon = styled.div`
  font-size: 2rem;
  margin-bottom: 8px;
  filter: drop-shadow(0 0 10px #00D9FF);
`;

const MetricValue = styled.div<{ $neon?: boolean }>`
  font-size: 1.75rem;
  font-weight: 900;
  color: ${(props) => (props.$neon ? "#00D9FF" : "#FAFAFA")};
  text-shadow: ${(props) => (props.$neon ? "0 0 20px rgba(0, 217, 255, 0.8)" : "none")};
  margin-bottom: 4px;
`;

const MetricLabel = styled.div`
  font-size: 0.75rem;
  color: rgba(0, 217, 255, 0.8);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const ViralityMeter = styled.div`
  margin-top: 24px;
  padding: 20px;
  background: linear-gradient(135deg, rgba(0, 217, 255, 0.05) 0%, rgba(0, 255, 136, 0.05) 100%);
  border: 2px solid rgba(0, 217, 255, 0.5);
  border-radius: 12px;
`;

const MeterLabel = styled.div`
  font-size: 0.875rem;
  font-weight: 700;
  color: #00D9FF;
  text-align: center;
  margin-bottom: 12px;
  letter-spacing: 2px;
`;

const MeterBar = styled.div`
  height: 24px;
  background: rgba(0, 217, 255, 0.1);
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid rgba(0, 217, 255, 0.3);
  margin-bottom: 12px;
`;

const MeterFill = styled.div<{ $percentage: number }>`
  height: 100%;
  width: ${(props) => props.$percentage}%;
  background: linear-gradient(90deg, #00D9FF 0%, #00FF88 100%);
  box-shadow: 0 0 20px rgba(0, 217, 255, 0.8);
  transition: width 1s ease;
  animation: ${pulse} 2s ease-in-out infinite;
`;

const MeterText = styled.div`
  font-size: 1.25rem;
  font-weight: 900;
  color: #00D9FF;
  text-align: center;
  text-shadow: 0 0 15px rgba(0, 217, 255, 0.8);
`;

const TimesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const TimeItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: rgba(0, 217, 255, 0.05);
  border: 1px solid rgba(0, 217, 255, 0.3);
  border-radius: 8px;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(0, 217, 255, 0.1);
    border-color: #00D9FF;
    box-shadow: 0 0 15px rgba(0, 217, 255, 0.3);
  }
`;

const TimeIcon = styled.div`
  font-size: 1.5rem;
  filter: drop-shadow(0 0 8px #00D9FF);
`;

const TimeInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const TimeDate = styled.div`
  font-size: 0.875rem;
  color: #FAFAFA;
  font-weight: 600;
`;

const TimeHour = styled.div`
  font-size: 0.75rem;
  color: rgba(0, 217, 255, 0.8);
`;

const TimeBadge = styled.span`
  background: linear-gradient(135deg, #00D9FF 0%, #00FF88 100%);
  color: #000;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 1px;
  box-shadow: 0 0 10px rgba(0, 217, 255, 0.6);
`;

const ScoreDisplay = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const ScoreTier = styled.div<{ $tier: string }>`
  font-size: 1.5rem;
  font-weight: 900;
  text-align: center;
  padding: 12px;
  border-radius: 8px;
  background: ${(props) => {
    switch (props.$tier) {
      case "Diamond":
        return "linear-gradient(135deg, #00D9FF 0%, #00FFFF 100%)";
      case "Gold":
        return "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)";
      case "Silver":
        return "linear-gradient(135deg, #C0C0C0 0%, #A8A8A8 100%)";
      default:
        return "linear-gradient(135deg, #CD7F32 0%, #8B4513 100%)";
    }
  }};
  color: #000;
  box-shadow: 0 0 25px ${(props) => {
    switch (props.$tier) {
      case "Diamond":
        return "rgba(0, 217, 255, 0.8)";
      case "Gold":
        return "rgba(255, 215, 0, 0.8)";
      case "Silver":
        return "rgba(192, 192, 192, 0.8)";
      default:
        return "rgba(205, 127, 50, 0.8)";
    }
  }};
`;

const ScoreDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const ScoreRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.875rem;
  color: #FAFAFA;
`;

const PriorityBadge = styled.span<{ $priority: "high" | "medium" | "low" }>`
  background: ${(props) =>
    props.$priority === "high"
      ? "linear-gradient(135deg, #00D9FF 0%, #00FF88 100%)"
      : props.$priority === "medium"
      ? "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)"
      : "linear-gradient(135deg, #666 0%, #888 100%)"};
  color: #000;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  box-shadow: 0 0 10px ${(props) =>
    props.$priority === "high"
      ? "rgba(0, 217, 255, 0.6)"
      : props.$priority === "medium"
      ? "rgba(255, 215, 0, 0.6)"
      : "rgba(136, 136, 136, 0.4)"};
`;
