"use client";

import { useState } from "react";
import styled, { keyframes } from "styled-components";

type Props = {

  userName: string;
  onComplete: () => void;
};

export default function OnboardingFlow({ userName, onComplete }: Props) {
  const [step, setStep] = useState(1);
  const [landingPageUrl, setLandingPageUrl] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const handlePlatformToggle = (platform: string) => {
    if (selectedPlatforms.includes(platform)) {
      setSelectedPlatforms(selectedPlatforms.filter((p) => p !== platform));
    } else {
      setSelectedPlatforms([...selectedPlatforms, platform]);
    }
  };

  const handleSaveLandingPage = async () => {
    if (!landingPageUrl) {
      alert("Please enter your landing page URL");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ landingPageUrl }),
      });

      if (response.ok) {
        setStep(2);
      } else {
        alert("Failed to save URL. Please try again.");
      }
    } catch {
      alert("Error saving URL");
    } finally {
      setLoading(false);
    }
  };

  const handleFinish = () => {
    onComplete();
  };

  return (
    <OnboardingOverlay>
      <OnboardingCard>
        {/* Progress Bar */}
        <ProgressBar>
          <ProgressFill $percentage={(step / 3) * 100} />
        </ProgressBar>

        {/* Step 1: Welcome */}
        {step === 1 && (
          <StepContent>
            <StepIcon>🚀</StepIcon>
            <StepTitle>Welcome to TrafficBot Pro!</StepTitle>
            <StepDescription>
              Hey <strong>{userName}</strong>! Let&apos;s get you set up in 2 minutes.
              <br />
              <br />
              This powerful tool will:
              <br />✅ Auto-post to Twitter, Instagram & TikTok
              <br />✅ Send DMs to influencers automatically
              <br />✅ Drive THOUSANDS of visitors to your page
              <br />✅ Track everything in real-time
            </StepDescription>

            <StepInput>
              <Label>📍 Your Landing Page URL</Label>
              <NeonInput
                type="url"
                value={landingPageUrl}
                onChange={(e) => setLandingPageUrl(e.target.value)}
                placeholder="https://your-landing-page.com"
              />
              <InputHint>This is where we&apos;ll drive all the traffic</InputHint>
            </StepInput>

            <ButtonRow>
              <NeonButton onClick={handleSaveLandingPage} disabled={!landingPageUrl || loading}>
                <ButtonGlow />
                {loading ? "⏳ Saving..." : "NEXT →"}
              </NeonButton>
            </ButtonRow>
          </StepContent>
        )}

        {/* Step 2: Platform Selection */}
        {step === 2 && (
          <StepContent>
            <StepIcon>🔗</StepIcon>
            <StepTitle>Choose Your Platforms</StepTitle>
            <StepDescription>
              Select which social media platforms you want to use.
              <br />
              You can add API keys later in Settings.
            </StepDescription>

            <PlatformGrid>
              <PlatformCard
                $selected={selectedPlatforms.includes("twitter")}
                onClick={() => handlePlatformToggle("twitter")}
              >
                <PlatformCardIcon>🐦</PlatformCardIcon>
                <PlatformCardName>Twitter / X</PlatformCardName>
                <PlatformCardDescription>
                  Best for viral threads and quick updates
                </PlatformCardDescription>
                {selectedPlatforms.includes("twitter") && <SelectedBadge>✓ SELECTED</SelectedBadge>}
              </PlatformCard>

              <PlatformCard
                $selected={selectedPlatforms.includes("instagram")}
                onClick={() => handlePlatformToggle("instagram")}
              >
                <PlatformCardIcon>📷</PlatformCardIcon>
                <PlatformCardName>Instagram</PlatformCardName>
                <PlatformCardDescription>Perfect for visual content and stories</PlatformCardDescription>
                {selectedPlatforms.includes("instagram") && <SelectedBadge>✓ SELECTED</SelectedBadge>}
              </PlatformCard>

              <PlatformCard
                $selected={selectedPlatforms.includes("tiktok")}
                onClick={() => handlePlatformToggle("tiktok")}
              >
                <PlatformCardIcon>🎵</PlatformCardIcon>
                <PlatformCardName>TikTok</PlatformCardName>
                <PlatformCardDescription>Massive reach with short videos</PlatformCardDescription>
                {selectedPlatforms.includes("tiktok") && <SelectedBadge>✓ SELECTED</SelectedBadge>}
              </PlatformCard>
            </PlatformGrid>

            <ButtonRow>
              <SecondaryButton onClick={() => setStep(1)}>← BACK</SecondaryButton>
              <NeonButton onClick={() => setStep(3)}>
                <ButtonGlow />
                NEXT →
              </NeonButton>
            </ButtonRow>
          </StepContent>
        )}

        {/* Step 3: All Set */}
        {step === 3 && (
          <StepContent>
            <StepIcon>🎉</StepIcon>
            <StepTitle>You&apos;re All Set!</StepTitle>
            <StepDescription>
              <strong>TrafficBot Pro is ready to explode your traffic! 🔥</strong>
              <br />
              <br />
              Here&apos;s what happens next:
            </StepDescription>

            <FeatureList>
              <FeatureItem>
                <FeatureIcon>🤖</FeatureIcon>
                <FeatureText>
                  <strong>Auto-Posting:</strong> System posts to your platforms 3x per day at peak times
                </FeatureText>
              </FeatureItem>

              <FeatureItem>
                <FeatureIcon>💬</FeatureIcon>
                <FeatureText>
                  <strong>Auto-DMs:</strong> Contacts 6 influencers daily with personalized messages
                </FeatureText>
              </FeatureItem>

              <FeatureItem>
                <FeatureIcon>📊</FeatureIcon>
                <FeatureText>
                  <strong>Analytics:</strong> Track every click, visit, and conversion in real-time
                </FeatureText>
              </FeatureItem>

              <FeatureItem>
                <FeatureIcon>🔥</FeatureIcon>
                <FeatureText>
                  <strong>Viral Tools:</strong> AI-powered content generator creates high-converting posts
                </FeatureText>
              </FeatureItem>
            </FeatureList>

            <ProTip>
              💡 <strong>Pro Tip:</strong> Go to Settings and connect your social media accounts to
              start posting immediately!
            </ProTip>

            <ButtonRow>
              <NeonButton onClick={handleFinish}>
                <ButtonGlow />
                🚀 LAUNCH DASHBOARD
              </NeonButton>
            </ButtonRow>
          </StepContent>
        )}
      </OnboardingCard>
    </OnboardingOverlay>
  );
}

// Animations
const slideIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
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

// Styled Components
const OnboardingOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.95);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
`;

const OnboardingCard = styled.div`
  background: linear-gradient(135deg, #0a0a0a 0%, #111111 100%);
  border: 2px solid #00d9ff;
  border-radius: 16px;
  max-width: 700px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 0 60px rgba(0, 217, 255, 0.5);
`;

const ProgressBar = styled.div`
  height: 4px;
  background: rgba(0, 217, 255, 0.2);
  border-radius: 4px 4px 0 0;
`;

const ProgressFill = styled.div<{ $percentage: number }>`
  height: 100%;
  width: ${(props) => props.$percentage}%;
  background: linear-gradient(90deg, #00d9ff 0%, #00ff88 100%);
  transition: width 0.5s ease;
`;

const StepContent = styled.div`
  padding: 48px 40px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  animation: ${slideIn} 0.5s ease;
`;

const StepIcon = styled.div`
  font-size: 4rem;
  text-align: center;
  filter: drop-shadow(0 0 20px #00d9ff);
`;

const StepTitle = styled.h2`
  font-size: 2rem;
  font-weight: 900;
  color: #00d9ff;
  text-shadow: 0 0 20px rgba(0, 217, 255, 0.8);
  text-align: center;
  margin: 0;
`;

const StepDescription = styled.p`
  font-size: 1rem;
  line-height: 1.8;
  color: #fafafa;
  text-align: center;
  margin: 0;

  strong {
    color: #00d9ff;
    font-weight: 700;
  }
`;

const StepInput = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-size: 0.875rem;
  font-weight: 600;
  color: #00d9ff;
  text-shadow: 0 0 5px rgba(0, 217, 255, 0.5);
`;

const NeonInput = styled.input`
  background: rgba(0, 217, 255, 0.05);
  border: 2px solid rgba(0, 217, 255, 0.3);
  border-radius: 8px;
  padding: 14px;
  font-size: 1rem;
  color: #fafafa;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #00d9ff;
    background: rgba(0, 217, 255, 0.1);
    box-shadow: 0 0 20px rgba(0, 217, 255, 0.3);
  }

  &::placeholder {
    color: rgba(0, 217, 255, 0.5);
  }
`;

const InputHint = styled.div`
  font-size: 0.75rem;
  color: rgba(0, 217, 255, 0.7);
`;

const ButtonRow = styled.div`
  display: flex;
  gap: 12px;
  justify-content: center;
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

const NeonButton = styled.button`
  position: relative;
  background: linear-gradient(135deg, #00d9ff 0%, #0099ff 100%);
  border: none;
  color: #000;
  padding: 16px 40px;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 1px;
  cursor: pointer;
  transition: all 0.3s ease;
  overflow: hidden;
  box-shadow: 0 0 30px rgba(0, 217, 255, 0.6);

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 0 40px rgba(0, 217, 255, 0.9);

    ${ButtonGlow} {
      opacity: 1;
    }
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const SecondaryButton = styled.button`
  background: rgba(0, 217, 255, 0.1);
  border: 2px solid rgba(0, 217, 255, 0.5);
  color: #00d9ff;
  padding: 16px 40px;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(0, 217, 255, 0.2);
    border-color: #00d9ff;
    box-shadow: 0 0 20px rgba(0, 217, 255, 0.4);
  }
`;

const PlatformGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
`;

const PlatformCard = styled.div<{ $selected: boolean }>`
  position: relative;
  background: ${(props) =>
    props.$selected
      ? "linear-gradient(135deg, rgba(0, 217, 255, 0.2) 0%, rgba(0, 153, 255, 0.2) 100%)"
      : "rgba(0, 217, 255, 0.05)"};
  border: 2px solid ${(props) => (props.$selected ? "#00d9ff" : "rgba(0, 217, 255, 0.3)")};
  border-radius: 12px;
  padding: 24px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: linear-gradient(135deg, rgba(0, 217, 255, 0.15) 0%, rgba(0, 153, 255, 0.15) 100%);
    border-color: #00d9ff;
    box-shadow: 0 0 25px rgba(0, 217, 255, 0.4);
    transform: translateY(-4px);
  }
`;

const PlatformCardIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 12px;
  filter: drop-shadow(0 0 10px #00d9ff);
`;

const PlatformCardName = styled.div`
  font-size: 1rem;
  font-weight: 700;
  color: #00d9ff;
  margin-bottom: 8px;
`;

const PlatformCardDescription = styled.div`
  font-size: 0.75rem;
  color: rgba(250, 250, 250, 0.7);
  line-height: 1.4;
`;

const SelectedBadge = styled.div`
  position: absolute;
  top: 12px;
  right: 12px;
  background: linear-gradient(135deg, #00d9ff 0%, #00ff88 100%);
  color: #000;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  box-shadow: 0 0 15px rgba(0, 217, 255, 0.8);
  animation: ${pulse} 2s ease-in-out infinite;
`;

const FeatureList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const FeatureItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 16px;
  background: rgba(0, 217, 255, 0.05);
  border: 1px solid rgba(0, 217, 255, 0.3);
  border-radius: 8px;
`;

const FeatureIcon = styled.div`
  font-size: 1.5rem;
  filter: drop-shadow(0 0 8px #00d9ff);
  flex-shrink: 0;
`;

const FeatureText = styled.div`
  font-size: 0.875rem;
  line-height: 1.6;
  color: #fafafa;

  strong {
    color: #00d9ff;
    font-weight: 700;
  }
`;

const ProTip = styled.div`
  background: linear-gradient(135deg, rgba(0, 217, 255, 0.1) 0%, rgba(0, 255, 136, 0.1) 100%);
  border: 2px solid rgba(0, 217, 255, 0.5);
  border-radius: 8px;
  padding: 16px;
  font-size: 0.875rem;
  line-height: 1.6;
  color: #fafafa;
  text-align: center;

  strong {
    color: #00d9ff;
    font-weight: 700;
  }
`;
