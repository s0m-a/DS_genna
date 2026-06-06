import { cookies } from "next/headers";
import { AUTH_COOKIE, AUTH_VALUE } from "@/lib/auth";
import { readProjects, writeProjects } from "@/lib/projectsServer";
import type { Project } from "@/lib/projectsStore";

async function isAuthed() {
  const cookieStore = await cookies();
  return cookieStore.get(AUTH_COOKIE)?.value === AUTH_VALUE;
}

// Public: the homepage reads the live project list from here.
export async function GET() {
  const projects = await readProjects();
  return Response.json(projects);
}

// Admin only: overwrite the project list with the array sent by the dashboard.
export async function PUT(request: Request) {
  if (!(await isAuthed())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  if (!Array.isArray(body)) {
    return Response.json(
      { error: "Expected an array of projects" },
      { status: 400 }
    );
  }

  await writeProjects(body as Project[]);
  return Response.json({ ok: true });
}
