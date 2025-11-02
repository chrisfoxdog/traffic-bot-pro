import { NextResponse } from "next/server";
import { runAutomation, updateAnalytics } from "@/lib/automation/scheduler";

// This endpoint runs the automation tasks
// In production, this should be called by a cron job (e.g., Vercel Cron, GitHub Actions, or external service)
export async function POST(request: Request) {
  try {
    // Optional: Add authentication to prevent unauthorized runs
    const authHeader = request.headers.get("authorization");
    const expectedToken = process.env.AUTOMATION_SECRET || "your-secret-key";

    if (authHeader !== `Bearer ${expectedToken}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    console.log("🚀 Starting automation run...");

    // Run all automation tasks
    const result = await runAutomation();

    // Update analytics
    await updateAnalytics();

    return NextResponse.json({
      message: "Automation completed successfully",
      ...result,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Automation error:", error);
    return NextResponse.json(
      {
        success: false,
        error: String(error),
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}

// GET endpoint for manual testing
export async function GET() {
  return NextResponse.json({
    message: "Automation API is running. Use POST with authorization to trigger tasks.",
    endpoints: {
      trigger: "POST /api/automation/run",
      auth: "Bearer token required",
    },
  });
}
