"use client";

import styled, { keyframes } from "styled-components";
import { getDaysRemainingInTrial } from "@/lib/pricing";

type Props = {
  trialEndDate: Date;
  onUpgrade: () => void;
};

export default function TrialBanner({ trialEndDate, onUpgrade }: Props) {
  const daysRemaining = getDaysRemainingInTrial(trialEndDate);

  if (daysRemaining <= 0) {
    return (
      <Banner $urgent={true}>
        <BannerIcon>⚠️</BannerIcon>
        <BannerContent>
          <BannerTitle>Your Trial Has Expired</BannerTitle>
          <BannerText>Upgrade now to continue using TrafficBot Pro!</BannerText>
        </BannerContent>
        <UpgradeButton onClick={onUpgrade}>
          <ButtonGlow />
          🚀 UPGRADE NOW
        </UpgradeButton>
        </Banner>
    );
  }

  if (daysRemaining <= 2) {
    return (
      <Banner $urgent={true}>
        <BannerIcon>⏰</BannerIcon>
        <BannerContent>
          <BannerTitle>Your Trial Ends in {daysRemaining} {daysRemaining === 1 ? "Day" : "Days"}!</BannerTitle>
          <BannerText>Upgrade now and keep driving massive traffic to your landing page!</BannerText>
        </BannerContent>
        <UpgradeButton onClick={onUpgrade}>
          <ButtonGlow />
          ⚡ UPGRADE NOW
        </UpgradeButton>
      </Banner>
    );
  }

  return (
    <Banner $urgent={false}>
      <BannerIcon>🎁</BannerIcon>
      <BannerContent>
        <BannerTitle>Free Trial Active - {daysRemaining} Days Remaining</BannerTitle>
        <BannerText>Enjoying TrafficBot Pro? Upgrade to unlock unlimited power!</BannerText>
      </BannerContent>
      <SecondaryButton onClick={onUpgrade}>
        View Plans
      </SecondaryButton>
    </Banner>
  );
}

// Animations
const pulse = keyframes`
  0%, 100% {
    box-shadow: 0 0 20px rgba(255, 107, 107, 0.5);
  }
  50% {
    box-shadow: 0 0 40px rgba(255, 107, 107, 0.8);
  }
`;

const slideDown = keyframes`
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// Styled Components
const Banner = styled.div<{ $urgent: boolean }>`
  background: ${(props) =>
    props.$urgent
      ? "linear-gradient(135deg, #FF6B6B 0%, #EE5A6F 100%)"
      : "linear-gradient(135deg, #00D9FF 0%, #0099FF 100%)"};
  padding: 16px 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  border-radius: 12px;
  margin-bottom: 24px;
  animation: ${slideDown} 0.5s ease, ${(props) => (props.$urgent ? pulse : "none")} 2s ease-in-out infinite;
  box-shadow: 0 4px 20px ${(props) => (props.$urgent ? "rgba(255, 107, 107, 0.4)" : "rgba(0, 217, 255, 0.4)")};

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

const BannerIcon = styled.div`
  font-size: 2rem;
  flex-shrink: 0;
  filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.5));
`;

const BannerContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const BannerTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 700;
  color: #000;
  margin: 0;
`;

const BannerText = styled.p`
  font-size: 0.875rem;
  color: rgba(0, 0, 0, 0.8);
  margin: 0;
`;

const ButtonGlow = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, transparent 0%, rgba(255, 255, 255, 0.3) 50%, transparent 100%);
  opacity: 0;
  transition: opacity 0.3s ease;
`;

const UpgradeButton = styled.button`
  position: relative;
  background: #000;
  border: none;
  color: #fff;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 1px;
  cursor: pointer;
  transition: all 0.3s ease;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);

    ${ButtonGlow} {
      opacity: 1;
    }
  }
`;

const SecondaryButton = styled.button`
  background: rgba(0, 0, 0, 0.2);
  border: 2px solid rgba(0, 0, 0, 0.3);
  color: #000;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(0, 0, 0, 0.3);
    border-color: rgba(0, 0, 0, 0.5);
    transform: translateY(-2px);
  }
`;
