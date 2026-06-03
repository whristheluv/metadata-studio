import type { ReactNode } from "react";
import { BarChart3, FileText, Sparkles } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import type { SavedProject } from "@/types/metadata";
import { EmptyState, ProjectRow } from "./project-card";

const aiModeLabel: Record<"live" | "mock" | "checking", { value: string; description: string }> = {
  live: { value: "Live", description: "Claude Haiku 연결됨" },
  mock: { value: "Mock", description: "Claude API 연결 준비 완료" },
  checking: { value: "…", description: "상태 확인 중" }
};

export function Dashboard({
  projects,
  recentProjects,
  aiMode,
  onLoad,
  onCreate
}: {
  projects: SavedProject[];
  recentProjects: SavedProject[];
  aiMode: "live" | "mock" | "checking";
  onLoad: (project: SavedProject) => void;
  onCreate: () => void;
}) {
  const ai = aiModeLabel[aiMode];

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard
          icon={<BarChart3 className="h-4 w-4 text-primary" />}
          label="총 프로젝트"
          value={projects.length.toString()}
          description="localStorage에 저장된 작업"
        />
        <MetricCard
          icon={<FileText className="h-4 w-4 text-primary" />}
          label="최근 생성"
          value={recentProjects.length.toString()}
          description="빠르게 다시 열 수 있는 프로젝트"
        />
        <MetricCard
          icon={<Sparkles className="h-4 w-4 text-primary" />}
          label="AI 상태"
          value={ai.value}
          description={ai.description}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>최근 프로젝트</CardTitle>
          <CardDescription>
            자주 수정하는 콘텐츠 메타데이터를 바로 다시 불러오세요.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {recentProjects.length === 0 ? (
            <EmptyState onCreate={onCreate} />
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {recentProjects.map((project) => (
                <ProjectRow key={project.id} project={project} onLoad={onLoad} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function MetricCard({
  icon,
  label,
  value,
  description
}: {
  icon: ReactNode;
  label: string;
  value: string;
  description: string;
}) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardDescription>{label}</CardDescription>
          {icon}
        </div>
        <CardTitle className="text-3xl">{value}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
