import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { db } from "@/lib/db";

// Helper to check authentication
function checkAuth() {
  const session = cookies().get("admin_session")?.value;
  return session === "authenticated";
}

// GET all bookings (Admin Only)
export async function GET() {
  try {
    if (!checkAuth()) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const bookings = await db.getBookings();
    return NextResponse.json({ success: true, data: bookings });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST new booking (Public)
export async function POST(request: Request) {
  try {
    const bookingData = await request.json();

    // Validation
    if (!bookingData.name || !bookingData.contact || !bookingData.shootType || !bookingData.date) {
      return NextResponse.json({ success: false, error: "Missing required booking details" }, { status: 400 });
    }

    const newBooking = {
      name: bookingData.name,
      contact: bookingData.contact,
      shootType: bookingData.shootType,
      date: bookingData.date,
      time: bookingData.time || "Not specified",
      brief: bookingData.brief || ""
    };

    await db.addBooking(newBooking);
    return NextResponse.json({ success: true, message: "Booking registered successfully!" });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// DELETE a booking (Admin Only)
export async function DELETE(request: Request) {
  try {
    if (!checkAuth()) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ success: false, error: "Missing booking ID" }, { status: 400 });
    }

    await db.deleteBooking(id);
    return NextResponse.json({ success: true, message: "Booking removed successfully" });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
