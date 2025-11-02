import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { whopSdk } from "@/lib/whop-api";
import prisma from "@/lib/db";
import { getOrCreateUser } from "@/lib/db/helpers";

// GET - List revenue streams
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

    const streams = await prisma.revenueStream.findMany({
      where: { userId: user.id },
      orderBy: { revenue: "desc" }
    });

    return NextResponse.json({ streams });
  } catch (error) {
    console.error("Error fetching revenue streams:", error);
    return NextResponse.json({ error: "Failed to fetch revenue streams" }, { status: 500 });
  }
}

// POST - Add revenue stream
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
    const { name, type, url, revenue } = body;

    if (!name || !type) {
      return NextResponse.json(
        { error: "Name and type are required" },
        { status: 400 }
      );
    }

    const stream = await prisma.revenueStream.create({
      data: {
        userId: user.id,
        name,
        type,
        url: url || null,
        revenue: revenue || 0
      }
    });

    return NextResponse.json({ stream }, { status: 201 });
  } catch (error) {
    console.error("Error creating revenue stream:", error);
    return NextResponse.json({ error: "Failed to create revenue stream" }, { status: 500 });
  }
}

// PATCH - Update revenue stream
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
    const { id, name, type, url, revenue, isActive } = body;

    if (!id) {
      return NextResponse.json({ error: "Stream ID is required" }, { status: 400 });
    }

    // Verify ownership
    const existingStream = await prisma.revenueStream.findFirst({
      where: { id, userId: user.id }
    });

    if (!existingStream) {
      return NextResponse.json({ error: "Revenue stream not found" }, { status: 404 });
    }

    const stream = await prisma.revenueStream.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(type && { type }),
        ...(url !== undefined && { url }),
        ...(revenue !== undefined && { revenue }),
        ...(isActive !== undefined && { isActive })
      }
    });

    return NextResponse.json({ stream });
  } catch (error) {
    console.error("Error updating revenue stream:", error);
    return NextResponse.json({ error: "Failed to update revenue stream" }, { status: 500 });
  }
}

// DELETE - Delete revenue stream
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
      return NextResponse.json({ error: "Stream ID is required" }, { status: 400 });
    }

    // Verify ownership
    const stream = await prisma.revenueStream.findFirst({
      where: { id: parseInt(id), userId: user.id }
    });

    if (!stream) {
      return NextResponse.json({ error: "Revenue stream not found" }, { status: 404 });
    }

    await prisma.revenueStream.delete({
      where: { id: parseInt(id) }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting revenue stream:", error);
    return NextResponse.json({ error: "Failed to delete revenue stream" }, { status: 500 });
  }
}
