import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { whopSdk } from "@/lib/whop-api";
import prisma from "@/lib/db";
import { getOrCreateUser } from "@/lib/db/helpers";

// PATCH - Update user settings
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
    const { landingPageUrl } = body;

    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: {
        ...(landingPageUrl !== undefined && { landingPageUrl })
      }
    });

    return NextResponse.json({ user: updatedUser });
  } catch (error) {
    console.error("Error updating settings:", error);
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 });
  }
}
