import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { db } from "@/lib/db";

// Helper to check authentication
function checkAuth() {
  const session = cookies().get("admin_session")?.value;
  return session === "authenticated";
}

// GET all stats
export async function GET() {
  try {
    const stats = await db.getStats();
    return NextResponse.json({ success: true, data: stats });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// PUT update stats
export async function PUT(request: Request) {
  try {
    if (!checkAuth()) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const { stats } = await request.json();

    if (!Array.isArray(stats)) {
      return NextResponse.json({ success: false, error: "Stats must be an array" }, { status: 400 });
    }

    await db.saveStats(stats);
    return NextResponse.json({ success: true, message: "Stats updated successfully" });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
