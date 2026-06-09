import { NextResponse } from "next/server";
import { syncYoutube } from "@/lib/syncYoutube";

export async function GET() {
  try {
    const result = await syncYoutube();

    if (result.inserted > 0) {
      await fetch(process.env.WEBHOOK_URL!, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: "new_videos",
          count: result.inserted,
          videos: result.videos,
        }),
      });
    }

    return NextResponse.json({
      success: true,
      inserted: result.inserted,
    });
  } catch (error) {
    console.error("CRON FAILED:", error);

    return NextResponse.json({
      success: false,
      error: String(error),
    });
  }
}