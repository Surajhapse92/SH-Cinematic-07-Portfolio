import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { promises as fs } from "fs";
import { join } from "path";
import { existsSync, mkdirSync } from "fs";

export async function POST(request: Request) {
  try {
    // 1. Verify Authentication
    const session = cookies().get("admin_session")?.value;
    if (session !== "authenticated") {
      return NextResponse.json({ success: false, error: "Unauthorized access" }, { status: 401 });
    }

    // 2. Parse Form Data
    const data = await request.formData();
    const file: File | null = data.get("file") as unknown as File;

    if (!file) {
      return NextResponse.json({ success: false, error: "No file provided" }, { status: 400 });
    }

    // 3. Process File Bytes
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // 4. Create upload folder if not exists
    const uploadDir = join(process.cwd(), "public", "uploads");
    if (!existsSync(uploadDir)) {
      mkdirSync(uploadDir, { recursive: true });
    }

    // Make unique filename to prevent overwriting
    const safeFilename = Date.now() + "-" + file.name.replace(/\s+/g, "_");
    const filePath = join(uploadDir, safeFilename);

    // 5. Write to local storage
    await fs.writeFile(filePath, buffer);

    return NextResponse.json({
      success: true,
      url: `/uploads/${safeFilename}`,
      filename: file.name
    });
  } catch (error: any) {
    console.error("File upload error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
