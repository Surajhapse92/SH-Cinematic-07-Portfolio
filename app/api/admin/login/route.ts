import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();

    const adminUser = process.env.ADMIN_USERNAME || "admin";
    const adminPass = process.env.ADMIN_PASSWORD || "adminpassword07";

    if (username === adminUser && password === adminPass) {
      const response = NextResponse.json({ success: true, message: "Logged in successfully" });

      // Set cookie dynamically via Next.js response cookies helper
      response.cookies.set("admin_session", "authenticated", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: 60 * 60 * 24 * 7 // 1 week
      });

      return response;
    }

    return NextResponse.json({ success: false, error: "Invalid username or password" }, { status: 401 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// GET request to check auth status or log out
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get("action");

  if (action === "logout") {
    const response = NextResponse.json({ success: true, message: "Logged out successfully" });
    response.cookies.set("admin_session", "", { path: "/", maxAge: 0 });
    return response;
  }

  // Otherwise check session status
  const cookiesList = request.headers.get("cookie") || "";
  const isAuthenticated = cookiesList.includes("admin_session=authenticated");

  return NextResponse.json({ authenticated: isAuthenticated });
}
