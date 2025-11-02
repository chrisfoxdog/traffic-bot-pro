"use client";

import { useState } from "react";
import styled, { keyframes } from "styled-components";
import { PRICING_TIERS, FEATURE_COMPARISON, ANNUAL_PRICING, type PricingTier } from "@/lib/pricing";

type Props = {
  currentTier?: PricingTier;
  onSelectPlan: (tier: PricingTier, billingCycle: "monthly" | "annual") => void;
};

export default function PricingPage({ currentTier = "free_trial", onSelectPlan }: Props) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");

  return (
    <Container>
      {/* Header */}
      <Header>
        <HeaderTitle>Choose Your Power Level 🚀</HeaderTitle>
        <HeaderSubtitle>
          Start with a <Strong>7-day FREE trial</Strong>. No credit card required!
        </HeaderSubtitle>

        {/* Billing Toggle */}
        <BillingToggle>
          <ToggleOption $active={billingCycle === "monthly"} onClick={() => setBillingCycle("monthly")}>
            Monthly
          </ToggleOption>
          <ToggleOption $active={billingCycle === "annual"} onClick={() => setBillingCycle("annual")}>
            Annual
            <SaveBadge>Save 20%</SaveBadge>
          </ToggleOption>
        </BillingToggle>
      </Header>

      {/* Pricing Cards */}
      <PricingGrid>
        {/* Free Trial */}
        <PricingCard $popular={false}>
          <Badge>{PRICING_TIERS.free_trial.badge}</Badge>
          <PlanName>{PRICING_TIERS.free_trial.name}</PlanName>
          <PriceSection>
            <Price>
              $0<PricePeriod>/7 days</PricePeriod>
            </Price>
          </PriceSection>
          <PlanDescription>{PRICING_TIERS.free_trial.description}</PlanDescription>

          <FeatureList>
            <Feature>✅ {PRICING_TIERS.free_trial.features.campaigns} Active Campaign</Feature>
            <Feature>✅ {PRICING_TIERS.free_trial.features.postsPerDay} Posts/Day</Feature>
            <Feature>✅ {PRICING_TIERS.free_trial.features.dmsPerDay} DMs/Day</Feature>
            <Feature>✅ {PRICING_TIERS.free_trial.features.platforms} Platforms</Feature>
            <Feature>✅ {PRICING_TIERS.free_trial.features.influencers} Influencers</Feature>
            <Feature>✅ All AI Tools</Feature>
            <Feature>✅ Real-Time Analytics</Feature>
          </FeatureList>

          <CTAButton
            onClick={() => onSelectPlan("free_trial", "monthly")}
            $variant="secondary"
            disabled={currentTier === "free_trial"}
          >
            <ButtonGlow />
            {currentTier === "free_trial" ? "CURRENT PLAN" : PRICING_TIERS.free_trial.ctaText}
          </CTAButton>
        </PricingCard>

        {/* Starter */}
        <PricingCard $popular={false}>
          <Badge>{PRICING_TIERS.starter.badge}</Badge>
          <PlanName>{PRICING_TIERS.starter.name}</PlanName>
          <PriceSection>
            <Price>
              ${billingCycle === "monthly" ? PRICING_TIERS.starter.price : ANNUAL_PRICING.starter.annual}
              <PricePeriod>/{billingCycle === "monthly" ? "mo" : "year"}</PricePeriod>
            </Price>
            {billingCycle === "annual" && <Savings>{ANNUAL_PRICING.starter.savings}</Savings>}
          </PriceSection>
          <PlanDescription>{PRICING_TIERS.starter.description}</PlanDescription>

          <FeatureList>
            <Feature>✅ {PRICING_TIERS.starter.features.campaigns} Active Campaigns</Feature>
            <Feature>✅ {PRICING_TIERS.starter.features.postsPerDay} Posts/Day per platform</Feature>
            <Feature>✅ {PRICING_TIERS.starter.features.dmsPerDay} DMs/Day total</Feature>
            <Feature>✅ {PRICING_TIERS.starter.features.platforms} Platforms</Feature>
            <Feature>✅ {PRICING_TIERS.starter.features.influencers} Influencers</Feature>
            <Feature>✅ All AI Tools</Feature>
            <Feature>✅ Priority Email Support</Feature>
          </FeatureList>

          <CTAButton
            onClick={() => onSelectPlan("starter", billingCycle)}
            $variant="secondary"
            disabled={currentTier === "starter"}
          >
            <ButtonGlow />
            {currentTier === "starter" ? "CURRENT PLAN" : PRICING_TIERS.starter.ctaText}
          </CTAButton>
        </PricingCard>

        {/* Pro - POPULAR */}
        <PricingCard $popular={true}>
          <PopularBanner>⚡ MOST POPULAR ⚡</PopularBanner>
          <Badge>{PRICING_TIERS.pro.badge}</Badge>
          <PlanName>{PRICING_TIERS.pro.name}</PlanName>
          <PriceSection>
            <Price>
              ${billingCycle === "monthly" ? PRICING_TIERS.pro.price : ANNUAL_PRICING.pro.annual}
              <PricePeriod>/{billingCycle === "monthly" ? "mo" : "year"}</PricePeriod>
            </Price>
            {billingCycle === "annual" && <Savings>{ANNUAL_PRICING.pro.savings}</Savings>}
          </PriceSection>
          <PlanDescription>{PRICING_TIERS.pro.description}</PlanDescription>

          <FeatureList>
            <Feature>✅ {PRICING_TIERS.pro.features.campaigns} Active Campaigns</Feature>
            <Feature>✅ {PRICING_TIERS.pro.features.postsPerDay} Posts/Day per platform</Feature>
            <Feature>✅ {PRICING_TIERS.pro.features.dmsPerDay} DMs/Day total</Feature>
            <Feature>✅ {PRICING_TIERS.pro.features.platforms} Platforms</Feature>
            <Feature>✅ {PRICING_TIERS.pro.features.influencers} Influencers</Feature>
            <Feature>✅ Advanced Analytics</Feature>
            <Feature>✅ A/B Testing</Feature>
            <Feature>✅ Custom Branding</Feature>
            <Feature>✅ Priority Chat Support</Feature>
          </FeatureList>

          <CTAButton
            onClick={() => onSelectPlan("pro", billingCycle)}
            $variant="primary"
            disabled={currentTier === "pro"}
          >
            <ButtonGlow />
            {currentTier === "pro" ? "CURRENT PLAN" : PRICING_TIERS.pro.ctaText}
          </CTAButton>
        </PricingCard>

        {/* Agency */}
        <PricingCard $popular={false}>
          <Badge>{PRICING_TIERS.agency.badge}</Badge>
          <PlanName>{PRICING_TIERS.agency.name}</PlanName>
          <PriceSection>
            <Price>
              ${billingCycle === "monthly" ? PRICING_TIERS.agency.price : ANNUAL_PRICING.agency.annual}
              <PricePeriod>/{billingCycle === "monthly" ? "mo" : "year"}</PricePeriod>
            </Price>
            {billingCycle === "annual" && <Savings>{ANNUAL_PRICING.agency.savings}</Savings>}
          </PriceSection>
          <PlanDescription>{PRICING_TIERS.agency.description}</PlanDescription>

          <FeatureList>
            <Feature>✅ Unlimited Campaigns</Feature>
            <Feature>✅ {PRICING_TIERS.agency.features.postsPerDay} Posts/Day per platform</Feature>
            <Feature>✅ {PRICING_TIERS.agency.features.dmsPerDay} DMs/Day total</Feature>
            <Feature>✅ {PRICING_TIERS.agency.features.platforms} Platforms</Feature>
            <Feature>✅ Unlimited Influencers</Feature>
            <Feature>✅ White Label</Feature>
            <Feature>✅ API Access</Feature>
            <Feature>✅ Custom Branding</Feature>
            <Feature>✅ 24/7 Priority Support</Feature>
          </FeatureList>

          <CTAButton
            onClick={() => onSelectPlan("agency", billingCycle)}
            $variant="secondary"
            disabled={currentTier === "agency"}
          >
            <ButtonGlow />
            {currentTier === "agency" ? "CURRENT PLAN" : PRICING_TIERS.agency.ctaText}
          </CTAButton>
        </PricingCard>
      </PricingGrid>

      {/* Feature Comparison Table */}
      <ComparisonSection>
        <ComparisonTitle>🔥 Feature Comparison 🔥</ComparisonTitle>

        {FEATURE_COMPARISON.map((category) => (
          <CategorySection key={category.category}>
            <CategoryTitle>{category.category}</CategoryTitle>
            <ComparisonTable>
              <thead>
                <tr>
                  <ComparisonTh>Feature</ComparisonTh>
                  <ComparisonTh>Starter</ComparisonTh>
                  <ComparisonTh>Pro</ComparisonTh>
                  <ComparisonTh>Agency</ComparisonTh>
                </tr>
              </thead>
              <tbody>
                {category.features.map((feature, idx) => (
                  <ComparisonTr key={idx}>
                    <ComparisonTd>{feature.name}</ComparisonTd>
                    <ComparisonTd>
                      {typeof feature.starter === "boolean" ? (
                        feature.starter ? (
                          <CheckMark>✓</CheckMark>
                        ) : (
                          <XMark>✗</XMark>
                        )
                      ) : (
                        <ValueText>{feature.starter}</ValueText>
                      )}
                    </ComparisonTd>
                    <ComparisonTd>
                      {typeof feature.pro === "boolean" ? (
                        feature.pro ? (
                          <CheckMark>✓</CheckMark>
                        ) : (
                          <XMark>✗</XMark>
                        )
                      ) : (
                        <ValueText>{feature.pro}</ValueText>
                      )}
                    </ComparisonTd>
                    <ComparisonTd>
                      {typeof feature.agency === "boolean" ? (
                        feature.agency ? (
                          <CheckMark>✓</CheckMark>
                        ) : (
                          <XMark>✗</XMark>
                        )
                      ) : (
                        <ValueText>{feature.agency}</ValueText>
                      )}
                    </ComparisonTd>
                  </ComparisonTr>
                ))}
              </tbody>
            </ComparisonTable>
          </CategorySection>
        ))}
      </ComparisonSection>

      {/* Money Back Guarantee */}
      <GuaranteeSection>
        <GuaranteeIcon>💎</GuaranteeIcon>
        <GuaranteeTitle>30-Day Money-Back Guarantee</GuaranteeTitle>
        <GuaranteeText>
          Try TrafficBot Pro risk-free! If you&apos;re not seeing results within 30 days, we&apos;ll refund 100% of your money. No questions asked.
        </GuaranteeText>
      </GuaranteeSection>
    </Container>
  );
}

// Animations
const neonPulse = keyframes`
  0%, 100% {
    box-shadow: 0 0 20px rgba(0, 217, 255, 0.4),
                0 0 40px rgba(0, 217, 255, 0.2);
  }
  50% {
    box-shadow: 0 0 30px rgba(0, 217, 255, 0.6),
                0 0 60px rgba(0, 217, 255, 0.3);
  }
`;

const slideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// Styled Components
const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 48px 24px;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 48px;
  animation: ${slideUp} 0.6s ease;
`;

const HeaderTitle = styled.h1`
  font-size: 3rem;
  font-weight: 900;
  color: #00d9ff;
  text-shadow: 0 0 30px rgba(0, 217, 255, 0.8);
  margin: 0 0 16px 0;
  letter-spacing: -1px;
`;

const HeaderSubtitle = styled.p`
  font-size: 1.25rem;
  color: #fafafa;
  margin: 0 0 32px 0;
`;

const Strong = styled.strong`
  color: #00d9ff;
  font-weight: 700;
`;

const BillingToggle = styled.div`
  display: inline-flex;
  background: rgba(0, 217, 255, 0.1);
  border: 2px solid rgba(0, 217, 255, 0.3);
  border-radius: 50px;
  padding: 4px;
  gap: 4px;
`;

const ToggleOption = styled.button<{ $active: boolean }>`
  background: ${(props) =>
    props.$active ? "linear-gradient(135deg, #00d9ff 0%, #0099ff 100%)" : "transparent"};
  color: ${(props) => (props.$active ? "#000" : "#00d9ff")};
  border: none;
  padding: 12px 32px;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    background: ${(props) =>
      props.$active
        ? "linear-gradient(135deg, #00d9ff 0%, #0099ff 100%)"
        : "rgba(0, 217, 255, 0.2)"};
  }
`;

const SaveBadge = styled.span`
  background: #00ff88;
  color: #000;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 700;
`;

const PricingGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  margin-bottom: 64px;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  }
`;

const PricingCard = styled.div<{ $popular: boolean }>`
  position: relative;
  background: linear-gradient(135deg, #0a0a0a 0%, #111111 100%);
  border: 2px solid ${(props) => (props.$popular ? "#00d9ff" : "rgba(0, 217, 255, 0.3)")};
  border-radius: 16px;
  padding: 32px 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  transition: all 0.3s ease;
  animation: ${slideUp} 0.6s ease;
  animation-delay: ${(props) => (props.$popular ? "0.1s" : "0s")};

  ${(props) =>
    props.$popular &&
    `
    transform: scale(1.05);
    animation: ${neonPulse} 3s ease-in-out infinite;
    z-index: 1;
  `}

  &:hover {
    transform: ${(props) => (props.$popular ? "scale(1.08)" : "scale(1.03)")};
    border-color: #00d9ff;
    box-shadow: 0 0 40px rgba(0, 217, 255, 0.4);
  }
`;

const PopularBanner = styled.div`
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, #00d9ff 0%, #00ff88 100%);
  color: #000;
  padding: 6px 20px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 900;
  letter-spacing: 1px;
  box-shadow: 0 0 20px rgba(0, 217, 255, 0.8);
`;

const Badge = styled.div`
  font-size: 1.5rem;
  font-weight: 900;
  text-align: center;
`;

const PlanName = styled.h3`
  font-size: 1.75rem;
  font-weight: 900;
  color: #00d9ff;
  text-align: center;
  margin: 0;
`;

const PriceSection = styled.div`
  text-align: center;
  padding: 16px 0;
  border-top: 1px solid rgba(0, 217, 255, 0.2);
  border-bottom: 1px solid rgba(0, 217, 255, 0.2);
`;

const Price = styled.div`
  font-size: 3rem;
  font-weight: 900;
  color: #00d9ff;
  text-shadow: 0 0 20px rgba(0, 217, 255, 0.8);
`;

const PricePeriod = styled.span`
  font-size: 1rem;
  color: #999;
  font-weight: 500;
`;

const Savings = styled.div`
  font-size: 0.875rem;
  color: #00ff88;
  font-weight: 700;
  margin-top: 8px;
`;

const PlanDescription = styled.p`
  font-size: 0.875rem;
  color: #999;
  text-align: center;
  margin: 0;
  min-height: 40px;
`;

const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
`;

const Feature = styled.li`
  font-size: 0.875rem;
  color: #fafafa;
  display: flex;
  align-items: flex-start;
  gap: 8px;
`;

const ButtonGlow = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, transparent 0%, rgba(0, 217, 255, 0.3) 50%, transparent 100%);
  opacity: 0;
  transition: opacity 0.3s ease;
`;

const CTAButton = styled.button<{ $variant: "primary" | "secondary" }>`
  position: relative;
  background: ${(props) =>
    props.$variant === "primary"
      ? "linear-gradient(135deg, #00d9ff 0%, #0099ff 100%)"
      : "rgba(0, 217, 255, 0.1)"};
  border: ${(props) => (props.$variant === "primary" ? "none" : "2px solid rgba(0, 217, 255, 0.5)")};
  color: ${(props) => (props.$variant === "primary" ? "#000" : "#00d9ff")};
  padding: 16px;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 1px;
  cursor: pointer;
  transition: all 0.3s ease;
  overflow: hidden;
  box-shadow: ${(props) =>
    props.$variant === "primary" ? "0 0 30px rgba(0, 217, 255, 0.6)" : "none"};

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 0 40px rgba(0, 217, 255, 0.8);

    ${ButtonGlow} {
      opacity: 1;
    }
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const ComparisonSection = styled.div`
  margin-top: 64px;
`;

const ComparisonTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 900;
  color: #00d9ff;
  text-shadow: 0 0 20px rgba(0, 217, 255, 0.8);
  text-align: center;
  margin-bottom: 48px;
`;

const CategorySection = styled.div`
  margin-bottom: 48px;
`;

const CategoryTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: #00d9ff;
  margin-bottom: 16px;
`;

const ComparisonTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  background: rgba(0, 217, 255, 0.05);
  border: 1px solid rgba(0, 217, 255, 0.2);
  border-radius: 12px;
  overflow: hidden;
`;

const ComparisonTh = styled.th`
  background: rgba(0, 217, 255, 0.1);
  color: #00d9ff;
  padding: 16px;
  text-align: left;
  font-size: 0.875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  border-bottom: 2px solid rgba(0, 217, 255, 0.3);
`;

const ComparisonTr = styled.tr`
  border-bottom: 1px solid rgba(0, 217, 255, 0.1);

  &:hover {
    background: rgba(0, 217, 255, 0.05);
  }
`;

const ComparisonTd = styled.td`
  padding: 16px;
  font-size: 0.875rem;
  color: #fafafa;
`;

const CheckMark = styled.span`
  color: #00ff88;
  font-size: 1.25rem;
  font-weight: 900;
`;

const XMark = styled.span`
  color: #666;
  font-size: 1.25rem;
  font-weight: 900;
`;

const ValueText = styled.span`
  color: #00d9ff;
  font-weight: 700;
`;

const GuaranteeSection = styled.div`
  background: linear-gradient(135deg, rgba(0, 217, 255, 0.1) 0%, rgba(0, 255, 136, 0.1) 100%);
  border: 2px solid rgba(0, 217, 255, 0.5);
  border-radius: 16px;
  padding: 48px 32px;
  text-align: center;
  margin-top: 64px;
`;

const GuaranteeIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 16px;
  filter: drop-shadow(0 0 20px #00d9ff);
`;

const GuaranteeTitle = styled.h3`
  font-size: 2rem;
  font-weight: 900;
  color: #00d9ff;
  text-shadow: 0 0 15px rgba(0, 217, 255, 0.8);
  margin: 0 0 16px 0;
`;

const GuaranteeText = styled.p`
  font-size: 1.125rem;
  color: #fafafa;
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.6;
`;
