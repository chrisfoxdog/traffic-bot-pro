import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { whopSdk } from "@/lib/whop-api";
import prisma from "@/lib/db";
import { getOrCreateUser } from "@/lib/db/helpers";

// GET - List platform connections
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

    const platforms = await prisma.platformConnection.findMany({
      where: { userId: user.id },
      orderBy: { platform: "asc" }
    });

    return NextResponse.json({ platforms });
  } catch (error) {
    console.error("Error fetching platforms:", error);
    return NextResponse.json({ error: "Failed to fetch platforms" }, { status: 500 });
  }
}

// POST - Add or update platform connection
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
    const { platform, accessToken, refreshToken, username } = body;

    if (!platform) {
      return NextResponse.json(
        { error: "Platform is required" },
        { status: 400 }
      );
    }

    const connection = await prisma.platformConnection.upsert({
      where: {
        userId_platform: {
          userId: user.id,
          platform
        }
      },
      update: {
        accessToken: accessToken || undefined,
        refreshToken: refreshToken || undefined,
        username: username || undefined,
        isActive: true
      },
      create: {
        userId: user.id,
        platform,
        accessToken: accessToken || null,
        refreshToken: refreshToken || null,
        username: username || null,
        isActive: true
      }
    });

    return NextResponse.json({ connection }, { status: 201 });
  } catch (error) {
    console.error("Error saving platform connection:", error);
    return NextResponse.json({ error: "Failed to save platform connection" }, { status: 500 });
  }
}

// PATCH - Update platform connection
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
    const { id, isActive, accessToken, refreshToken, username } = body;

    if (!id) {
      return NextResponse.json({ error: "Connection ID is required" }, { status: 400 });
    }

    // Verify ownership
    const existingConnection = await prisma.platformConnection.findFirst({
      where: { id, userId: user.id }
    });

    if (!existingConnection) {
      return NextResponse.json({ error: "Platform connection not found" }, { status: 404 });
    }

    const connection = await prisma.platformConnection.update({
      where: { id },
      data: {
        ...(isActive !== undefined && { isActive }),
        ...(accessToken && { accessToken }),
        ...(refreshToken && { refreshToken }),
        ...(username && { username })
      }
    });

    return NextResponse.json({ connection });
  } catch (error) {
    console.error("Error updating platform connection:", error);
    return NextResponse.json({ error: "Failed to update platform connection" }, { status: 500 });
  }
}

// DELETE - Remove platform connection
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
      return NextResponse.json({ error: "Connection ID is required" }, { status: 400 });
    }

    // Verify ownership
    const connection = await prisma.platformConnection.findFirst({
      where: { id: parseInt(id), userId: user.id }
    });

    if (!connection) {
      return NextResponse.json({ error: "Platform connection not found" }, { status: 404 });
    }

    await prisma.platformConnection.delete({
      where: { id: parseInt(id) }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting platform connection:", error);
    return NextResponse.json({ error: "Failed to delete platform connection" }, { status: 500 });
  }
}
