import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { db } from "@/lib/db";

// Helper to check authentication
function checkAuth() {
  const session = cookies().get("admin_session")?.value;
  return session === "authenticated";
}

// GET all projects
export async function GET() {
  try {
    const projects = await db.getProjects();
    return NextResponse.json({ success: true, data: projects });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST new project
export async function POST(request: Request) {
  try {
    if (!checkAuth()) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const projectData = await request.json();

    // Simple validation
    if (!projectData.title || !projectData.category || !projectData.orientation || !projectData.videoUrl) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 });
    }

    const newProject = {
      id: projectData.id || "proj-" + Date.now(),
      title: projectData.title,
      category: projectData.category,
      orientation: projectData.orientation,
      videoUrl: projectData.videoUrl,
      thumbnail: projectData.thumbnail || "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&auto=format&fit=crop",
      duration: projectData.duration || "0:30",
      description: projectData.description || ""
    };

    await db.addProject(newProject);
    return NextResponse.json({ success: true, data: newProject });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// PUT update project
export async function PUT(request: Request) {
  try {
    if (!checkAuth()) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const { id, ...updatedFields } = await request.json();

    if (!id) {
      return NextResponse.json({ success: false, error: "Missing project ID" }, { status: 400 });
    }

    await db.updateProject(id, updatedFields);
    return NextResponse.json({ success: true, message: "Project updated successfully" });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// DELETE project
export async function DELETE(request: Request) {
  try {
    if (!checkAuth()) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ success: false, error: "Missing project ID" }, { status: 400 });
    }

    await db.deleteProject(id);
    return NextResponse.json({ success: true, message: "Project deleted successfully" });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
