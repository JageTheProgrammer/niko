import { NextResponse } from "next/server";
import { syncYoutube } from "@/lib/syncYoutube";

export async function GET() {
  try {
    const result = await syncYoutube();

    return NextResponse.json({
      success: true,
      manuallyTriggered: true,
      inserted: result.inserted,
      videos: result.videos,
    });
  } catch (error) {
    console.error("Manual sync failed:", error);

    return NextResponse.json(
      {
        success: false,
        error: String(error),
      },
      { status: 500 }
    );
  }
}