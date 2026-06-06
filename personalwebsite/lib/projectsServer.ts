import { promises as fs } from "fs";
import path from "path";
import type { Project } from "./projectsStore";

// Server-only helpers that read/write the projects JSON file on disk.
// Only import this from Route Handlers / server code — it uses Node's fs.
const FILE = path.join(process.cwd(), "lib", "projects.json");

export async function readProjects(): Promise<Project[]> {
  const raw = await fs.readFile(FILE, "utf-8");
  return JSON.parse(raw) as Project[];
}

export async function writeProjects(projects: Project[]): Promise<void> {
  await fs.writeFile(FILE, JSON.stringify(projects, null, 2) + "\n", "utf-8");
}
