import { FileText, Plus } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import type { SavedProject } from "@/types/metadata";

export function ProjectSummary({ project }: { project: SavedProject }) {
  return (
    <div>
      <p className="font-medium">{project.name}</p>
      <p className="mt-1 text-sm text-muted-foreground">
        {project.input.contentType} · {project.input.tone} ·{" "}
        {formatDate(project.updatedAt)}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {project.input.keywords
          .split(",")
          .map((keyword) => keyword.trim())
          .filter(Boolean)
          .slice(0, 4)
          .map((keyword) => (
            <Badge key={keyword}>{keyword}</Badge>
          ))}
      </div>
    </div>
  );
}

export function ProjectRow({
  project,
  onLoad
}: {
  project: SavedProject;
  onLoad: (project: SavedProject) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onLoad(project)}
      className="rounded-lg border border-border bg-background p-4 text-left transition-colors hover:bg-accent"
    >
      <ProjectSummary project={project} />
    </button>
  );
}

export function EmptyState({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="flex min-h-[280px] items-center justify-center rounded-lg border border-dashed border-border bg-background/70 p-6">
      <div className="max-w-sm text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-card">
          <FileText className="h-5 w-5 text-primary" aria-hidden="true" />
        </div>
        <h2 className="mt-5 text-lg font-semibold">아직 저장된 프로젝트가 없습니다</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          첫 메타데이터 세트를 생성하고 저장하면 대시보드와 프로젝트 목록에서
          다시 불러올 수 있습니다.
        </p>
        <Button className="mt-5" onClick={onCreate}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          새 프로젝트 시작
        </Button>
      </div>
    </div>
  );
}
