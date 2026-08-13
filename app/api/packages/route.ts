import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { db } from "@/lib/db";

// Helper to check authentication
function checkAuth() {
  const session = cookies().get("admin_session")?.value;
  return session === "authenticated";
}

// GET all packages
export async function GET() {
  try {
    const packages = await db.getPackages();
    return NextResponse.json({ success: true, data: packages });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST new package
export async function POST(request: Request) {
  try {
    if (!checkAuth()) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const pkgData = await request.json();

    // Simple validation
    if (!pkgData.name || !pkgData.price || !pkgData.features) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 });
    }

    const newPkg = {
      id: pkgData.id || "pkg-" + Date.now(),
      name: pkgData.name,
      price: pkgData.price,
      billing: pkgData.billing || "per session",
      description: pkgData.description || "",
      features: Array.isArray(pkgData.features) ? pkgData.features : [pkgData.features],
      badge: pkgData.badge || "Creative Shoot",
      buttonText: pkgData.buttonText || "Choose Package",
      isPopular: pkgData.isPopular || false,
      themeClass: pkgData.themeClass || "border-cyan-500/30 shadow-cyan-500/5",
      btnColor: pkgData.btnColor || "bg-cyan-600 hover:bg-cyan-500",
      featureIconColor: pkgData.featureIconColor || "text-cyan-400"
    };

    await db.addPackage(newPkg);
    return NextResponse.json({ success: true, data: newPkg });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// PUT update package
export async function PUT(request: Request) {
  try {
    if (!checkAuth()) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const { id, ...updatedFields } = await request.json();

    if (!id) {
      return NextResponse.json({ success: false, error: "Missing package ID" }, { status: 400 });
    }

    await db.updatePackage(id, updatedFields);
    return NextResponse.json({ success: true, message: "Package updated successfully" });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// DELETE package
export async function DELETE(request: Request) {
  try {
    if (!checkAuth()) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ success: false, error: "Missing package ID" }, { status: 400 });
    }

    await db.deletePackage(id);
    return NextResponse.json({ success: true, message: "Package deleted successfully" });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
