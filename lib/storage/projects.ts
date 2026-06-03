import type { SavedProject } from "@/types/metadata";
import { SavedProjectsSchema } from "@/lib/schema";

const STORAGE_KEY = "metadata-studio-projects";

export function getSavedProjects(): SavedProject[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    const result = SavedProjectsSchema.safeParse(parsed);
    if (!result.success) {
      console.warn("localStorage 데이터 검증 실패, 초기화:", result.error);
      return [];
    }
    return result.data;
  } catch {
    return [];
  }
}

export function persistProjects(projects: SavedProject[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

export function saveProject(project: SavedProject) {
  const projects = getSavedProjects();
  const next = [
    project,
    ...projects.filter((current) => current.id !== project.id)
  ];
  persistProjects(next);
  return next;
}

export function deleteProject(projectId: string) {
  const next = getSavedProjects().filter((project) => project.id !== projectId);
  persistProjects(next);
  return next;
}
