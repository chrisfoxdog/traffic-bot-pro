import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { whopSdk } from "@/lib/whop-api";
import prisma from "@/lib/db";
import { getOrCreateUser, schedulePost } from "@/lib/db/helpers";

// GET - List all posts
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
    const status = searchParams.get("status");
    const platform = searchParams.get("platform");
    const limit = parseInt(searchParams.get("limit") || "50");

    const posts = await prisma.post.findMany({
      where: {
        userId: user.id,
        ...(status && { status }),
        ...(platform && { platform })
      },
      orderBy: { createdAt: "desc" },
      take: limit
    });

    return NextResponse.json({ posts });
  } catch (error) {
    console.error("Error fetching posts:", error);
    return NextResponse.json({ error: "Failed to fetch posts" }, { status: 500 });
  }
}

// POST - Create/schedule new post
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
    const { campaignId, platform, content, scheduledAt, mediaUrls } = body;

    if (!platform || !content || !scheduledAt) {
      return NextResponse.json(
        { error: "Platform, content, and scheduled time are required" },
        { status: 400 }
      );
    }

    const post = await schedulePost(
      user.id,
      campaignId || null,
      platform,
      content,
      new Date(scheduledAt),
      mediaUrls
    );

    return NextResponse.json({ post }, { status: 201 });
  } catch (error) {
    console.error("Error creating post:", error);
    return NextResponse.json({ error: "Failed to create post" }, { status: 500 });
  }
}

// PATCH - Update post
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
    const { id, content, status, scheduledAt, views, clicks, engagement } = body;

    if (!id) {
      return NextResponse.json({ error: "Post ID is required" }, { status: 400 });
    }

    // Verify ownership
    const existingPost = await prisma.post.findFirst({
      where: { id, userId: user.id }
    });

    if (!existingPost) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    const post = await prisma.post.update({
      where: { id },
      data: {
        ...(content && { content }),
        ...(status && { status }),
        ...(scheduledAt && { scheduledAt: new Date(scheduledAt) }),
        ...(views !== undefined && { views }),
        ...(clicks !== undefined && { clicks }),
        ...(engagement !== undefined && { engagement })
      }
    });

    return NextResponse.json({ post });
  } catch (error) {
    console.error("Error updating post:", error);
    return NextResponse.json({ error: "Failed to update post" }, { status: 500 });
  }
}

// DELETE - Delete post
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
      return NextResponse.json({ error: "Post ID is required" }, { status: 400 });
    }

    // Verify ownership
    const post = await prisma.post.findFirst({
      where: { id: parseInt(id), userId: user.id }
    });

    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    await prisma.post.delete({
      where: { id: parseInt(id) }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting post:", error);
    return NextResponse.json({ error: "Failed to delete post" }, { status: 500 });
  }
}
