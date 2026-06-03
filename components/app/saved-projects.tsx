import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import type { SavedProject } from "@/types/metadata";
import { EmptyState, ProjectSummary } from "./project-card";

export function SavedProjects({
  projects,
  onLoad,
  onDelete,
  onCreate
}: {
  projects: SavedProject[];
  onLoad: (project: SavedProject) => void;
  onDelete: (projectId: string) => void;
  onCreate: () => void;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>저장된 프로젝트</CardTitle>
        <CardDescription>
          저장한 프로젝트를 다시 불러오거나 더 이상 필요 없는 항목을 삭제하세요.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {projects.length === 0 ? (
          <EmptyState onCreate={onCreate} />
        ) : (
          <div className="grid gap-3">
            {projects.map((project) => (
              <div
                key={project.id}
                className="flex flex-col gap-4 rounded-lg border border-border bg-background p-4 md:flex-row md:items-center md:justify-between"
              >
                <ProjectSummary project={project} />
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onLoad(project)}
                  >
                    불러오기
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDelete(project.id)}
                    aria-label={`${project.name} 삭제`}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
