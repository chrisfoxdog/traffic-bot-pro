import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { whopSdk } from "@/lib/whop-api";
import prisma from "@/lib/db";
import { getOrCreateUser } from "@/lib/db/helpers";
import { calculateTrialEndDate, PRICING_TIERS, type PricingTier } from "@/lib/pricing";

// GET - Get current subscription info
export async function GET(_request: NextRequest) {
  try {
    const headersList = await headers();
    const { userId: whopUserId } = await whopSdk.verifyUserToken(headersList);

    const userInfo = await whopSdk.users.getUser({ userId: whopUserId });
    const user = await getOrCreateUser(
      whopUserId,
      undefined,
      userInfo.username || undefined
    );

    return NextResponse.json({
      subscription: {
        tier: user.subscriptionTier,
        status: user.subscriptionStatus,
        trialEndDate: user.trialEndDate,
        subscriptionEndDate: user.subscriptionEndDate,
      },
      limits: PRICING_TIERS[user.subscriptionTier as PricingTier].limits,
    });
  } catch (error) {
    console.error("Error fetching subscription:", error);
    return NextResponse.json({ error: "Failed to fetch subscription" }, { status: 500 });
  }
}

// POST - Start free trial or upgrade subscription
export async function POST(request: NextRequest) {
  try {
    const headersList = await headers();
    const { userId: whopUserId } = await whopSdk.verifyUserToken(headersList);

    const userInfo = await whopSdk.users.getUser({ userId: whopUserId });
    const user = await getOrCreateUser(
      whopUserId,
      undefined,
      userInfo.username || undefined
    );

    const body = await request.json();
    const { tier, billingCycle } = body as { tier: PricingTier; billingCycle: "monthly" | "annual" };

    if (!tier) {
      return NextResponse.json({ error: "Tier is required" }, { status: 400 });
    }

    const now = new Date();

    // Handle free trial
    if (tier === "free_trial") {
      const trialEndDate = calculateTrialEndDate(now);

      await prisma.user.update({
        where: { id: user.id },
        data: {
          subscriptionTier: "free_trial",
          subscriptionStatus: "trial",
          trialStartDate: now,
          trialEndDate,
        },
      });

      return NextResponse.json({
        success: true,
        message: "Free trial started!",
        trialEndDate,
      });
    }

    // Handle paid subscription
    // In production, this would integrate with Whop's payment system
    // For now, we'll simulate it

    const subscriptionEndDate = new Date(now);
    if (billingCycle === "annual") {
      subscriptionEndDate.setFullYear(subscriptionEndDate.getFullYear() + 1);
    } else {
      subscriptionEndDate.setMonth(subscriptionEndDate.getMonth() + 1);
    }

    await prisma.user.update({
      where: { id: user.id },
      data: {
        subscriptionTier: tier,
        subscriptionStatus: "active",
        subscriptionStartDate: now,
        subscriptionEndDate,
      },
    });

    return NextResponse.json({
      success: true,
      message: `Successfully upgraded to ${PRICING_TIERS[tier].name}!`,
      subscription: {
        tier,
        status: "active",
        endDate: subscriptionEndDate,
      },
    });
  } catch (error) {
    console.error("Error updating subscription:", error);
    return NextResponse.json({ error: "Failed to update subscription" }, { status: 500 });
  }
}

// PATCH - Cancel subscription
export async function PATCH(_request: NextRequest) {
  try {
    const headersList = await headers();
    const { userId: whopUserId } = await whopSdk.verifyUserToken(headersList);

    const userInfo = await whopSdk.users.getUser({ userId: whopUserId });
    const user = await getOrCreateUser(
      whopUserId,
      undefined,
      userInfo.username || undefined
    );

    await prisma.user.update({
      where: { id: user.id },
      data: {
        subscriptionStatus: "cancelled",
      },
    });

    return NextResponse.json({
      success: true,
      message: "Subscription cancelled. You'll have access until your billing period ends.",
    });
  } catch (error) {
    console.error("Error cancelling subscription:", error);
    return NextResponse.json({ error: "Failed to cancel subscription" }, { status: 500 });
  }
}
