import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { whopSdk } from "@/lib/whop-api";
import prisma from "@/lib/db";
import { getOrCreateUser, addInfluencer } from "@/lib/db/helpers";

// GET - List all influencers
export async function GET(request: NextRequest) {
  try {
    const headersList = await headers();
    const { userId: whopUserId } = await whopSdk.verifyUserToken(headersList);

    const userInfo = await whopSdk.users.getUser({ userId: whopUserId });
    const user = await getOrCreateUser(
      whopUserId,
      undefined,
      userInfo.username || undefined
    );

    const { searchParams } = new URL(request.url);
    const platform = searchParams.get("platform");
    const status = searchParams.get("status");

    const influencers = await prisma.influencer.findMany({
      where: {
        userId: user.id,
        ...(platform && { platform }),
        ...(status && { status })
      },
      include: {
        dmLogs: {
          take: 5,
          orderBy: { sentAt: "desc" }
        }
      },
      orderBy: { createdAt: "desc" }
    });

    return NextResponse.json({ influencers });
  } catch (error) {
    console.error("Error fetching influencers:", error);
    return NextResponse.json({ error: "Failed to fetch influencers" }, { status: 500 });
  }
}

// POST - Add new influencer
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
    const { platform, username, handle, followers } = body;

    if (!platform || !username || !handle) {
      return NextResponse.json(
        { error: "Platform, username, and handle are required" },
        { status: 400 }
      );
    }

    const influencer = await addInfluencer(
      user.id,
      platform,
      username,
      handle,
      followers
    );

    return NextResponse.json({ influencer }, { status: 201 });
  } catch (error) {
    console.error("Error adding influencer:", error);
    return NextResponse.json({ error: "Failed to add influencer" }, { status: 500 });
  }
}

// PATCH - Update influencer
export async function PATCH(request: NextRequest) {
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
    const { id, status, notes, followers } = body;

    if (!id) {
      return NextResponse.json({ error: "Influencer ID is required" }, { status: 400 });
    }

    // Verify ownership
    const existingInfluencer = await prisma.influencer.findFirst({
      where: { id, userId: user.id }
    });

    if (!existingInfluencer) {
      return NextResponse.json({ error: "Influencer not found" }, { status: 404 });
    }

    const influencer = await prisma.influencer.update({
      where: { id },
      data: {
        ...(status && { status }),
        ...(notes !== undefined && { notes }),
        ...(followers !== undefined && { followers })
      }
    });

    return NextResponse.json({ influencer });
  } catch (error) {
    console.error("Error updating influencer:", error);
    return NextResponse.json({ error: "Failed to update influencer" }, { status: 500 });
  }
}

// DELETE - Delete influencer
export async function DELETE(request: NextRequest) {
  try {
    const headersList = await headers();
    const { userId: whopUserId } = await whopSdk.verifyUserToken(headersList);

    const userInfo = await whopSdk.users.getUser({ userId: whopUserId });
    const user = await getOrCreateUser(
      whopUserId,
      undefined,
      userInfo.username || undefined
    );

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Influencer ID is required" }, { status: 400 });
    }

    // Verify ownership
    const influencer = await prisma.influencer.findFirst({
      where: { id: parseInt(id), userId: user.id }
    });

    if (!influencer) {
      return NextResponse.json({ error: "Influencer not found" }, { status: 404 });
    }

    await prisma.influencer.delete({
      where: { id: parseInt(id) }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting influencer:", error);
    return NextResponse.json({ error: "Failed to delete influencer" }, { status: 500 });
  }
}
