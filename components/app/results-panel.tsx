import type { ReactNode } from "react";
import {
  Check,
  Clipboard,
  Download,
  FileJson,
  FolderOpen,
  Sparkles
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { toMarkdown } from "@/lib/export/metadataExport";
import type {
  CopyTarget,
  GeneratedMetadata,
  MetadataInput
} from "@/types/metadata";

export function ResultsPanel({
  input,
  output,
  copied,
  onCopy,
  onSave,
  onExportMarkdown,
  onExportJson,
  isGenerating
}: {
  input: MetadataInput;
  output: GeneratedMetadata | null;
  copied: CopyTarget | null;
  onCopy: (target: CopyTarget, text: string) => void;
  onSave: () => void;
  onExportMarkdown: () => void;
  onExportJson: () => void;
  isGenerating: boolean;
}) {
  if (!output) {
    if (isGenerating) {
      return <ResultsSkeleton />;
    }
    return (
      <Card className="min-h-[520px]">
        <CardContent className="flex h-full min-h-[520px] items-center justify-center">
          <div className="max-w-md text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-card">
              <Sparkles className="h-5 w-5 text-primary" aria-hidden="true" />
            </div>
            <h2 className="mt-5 text-lg font-semibold">결과 대기 중</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              왼쪽 입력 폼을 작성하면 제목 후보, SEO 설명, 태그, 썸네일 훅,
              Shorts 메타데이터가 이 영역에 정리됩니다.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4">
      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>생성 결과</CardTitle>
            <CardDescription>
              각 섹션을 복사하거나 Markdown/JSON으로 내보낼 수 있습니다.
            </CardDescription>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={onSave}>
              <FolderOpen className="h-4 w-4" aria-hidden="true" />
              저장
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onCopy("all", toMarkdown({ input, output }))}
            >
              {copied === "all" ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Clipboard className="h-4 w-4" aria-hidden="true" />
              )}
              전체 복사
            </Button>
            <Button variant="outline" size="sm" onClick={onExportMarkdown}>
              <Download className="h-4 w-4" aria-hidden="true" />
              Markdown
            </Button>
            <Button variant="outline" size="sm" onClick={onExportJson}>
              <FileJson className="h-4 w-4" aria-hidden="true" />
              JSON
            </Button>
          </div>
        </CardHeader>
      </Card>

      <SectionCard
        title="제목 옵션"
        description="클릭 어필 점수는 제목 길이, 긴장감, 명확성, 키워드 적합도를 기준으로 산정합니다."
        copied={copied === "titles"}
        onCopy={() =>
          onCopy(
            "titles",
            output.titles
              .map((item) => `${item.title} - ${item.clickAppealScore}/100`)
              .join("\n")
          )
        }
      >
        <div className="grid gap-3">
          {output.titles.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-3 rounded-md border border-border bg-background p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <p className="text-sm font-medium leading-6">{item.title}</p>
              <Badge className="w-fit bg-primary/10 text-primary">
                {item.clickAppealScore}/100
              </Badge>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="SEO 설명"
        copied={copied === "description"}
        onCopy={() => onCopy("description", output.description)}
      >
        <p className="whitespace-pre-line text-sm leading-7 text-muted-foreground">
          {output.description}
        </p>
      </SectionCard>

      <SectionCard
        title="태그"
        copied={copied === "tags"}
        onCopy={() => onCopy("tags", output.tags.join(", "))}
      >
        <div className="flex flex-wrap gap-2">
          {output.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="썸네일 훅"
        copied={copied === "hooks"}
        onCopy={() => onCopy("hooks", output.thumbnailHooks.join("\n"))}
      >
        <div className="grid gap-2 sm:grid-cols-2">
          {output.thumbnailHooks.map((hook) => (
            <div
              key={hook}
              className="rounded-md border border-border bg-background p-4 text-sm font-semibold"
            >
              {hook}
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="Shorts 메타데이터"
        copied={copied === "shorts"}
        onCopy={() =>
          onCopy(
            "shorts",
            `${output.shorts.title}\n\n${output.shorts.description}\n\n${output.shorts.hashtags.join(" ")}`
          )
        }
      >
        <div className="grid gap-3">
          <ResultLine label="제목" value={output.shorts.title} />
          <ResultLine label="설명" value={output.shorts.description} />
          <div className="flex flex-wrap gap-2">
            {output.shorts.hashtags.map((hashtag) => (
              <Badge key={hashtag} className="bg-primary/10 text-primary">
                {hashtag}
              </Badge>
            ))}
          </div>
        </div>
      </SectionCard>
    </div>
  );
}

function SectionCard({
  title,
  description,
  copied,
  onCopy,
  children
}: {
  title: string;
  description?: string;
  copied: boolean;
  onCopy: () => void;
  children: ReactNode;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle>{title}</CardTitle>
          {description ? <CardDescription>{description}</CardDescription> : null}
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onCopy}
          aria-label={`${title} 복사`}
        >
          {copied ? (
            <Check className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Clipboard className="h-4 w-4" aria-hidden="true" />
          )}
        </Button>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

function ResultLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-border bg-background p-4">
      <p className="text-xs font-medium uppercase text-muted-foreground">
        {label}
      </p>
      <p className="mt-2 text-sm leading-6">{value}</p>
    </div>
  );
}

function SkeletonBlock({ className }: { className?: string }) {
  return (
    <div className={`animate-pulse rounded-md bg-muted ${className ?? ""}`} />
  );
}

function ResultsSkeleton() {
  return (
    <div className="grid gap-4" aria-label="메타데이터 생성 중" aria-busy="true">
      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <SkeletonBlock className="h-5 w-20" />
            <SkeletonBlock className="h-4 w-52" />
          </div>
          <div className="flex gap-2">
            {[72, 72, 88, 72].map((w, i) => (
              <SkeletonBlock key={i} className={`h-8 w-${w === 88 ? "24" : "16"}`} />
            ))}
          </div>
        </CardHeader>
      </Card>

      {[
        { titleW: "w-16", rows: 5, rowH: "h-14" },
        { titleW: "w-20", rows: 3, rowH: "h-5" },
        { titleW: "w-8", rows: 1, rowH: "h-8", flex: true },
        { titleW: "w-20", rows: 2, rowH: "h-16", grid: true },
        { titleW: "w-32", rows: 2, rowH: "h-16" }
      ].map((section, i) => (
        <Card key={i}>
          <CardHeader className="flex flex-row items-start justify-between gap-4">
            <SkeletonBlock className={`h-5 ${section.titleW}`} />
            <SkeletonBlock className="h-8 w-8 shrink-0" />
          </CardHeader>
          <CardContent>
            {section.flex ? (
              <div className="flex flex-wrap gap-2">
                {[64, 80, 56, 72, 60, 88].map((w, j) => (
                  <SkeletonBlock key={j} className={`h-6 w-${w > 70 ? "20" : "16"}`} />
                ))}
              </div>
            ) : (
              <div className={`grid gap-3 ${section.grid ? "sm:grid-cols-2" : ""}`}>
                {Array.from({ length: section.rows }).map((_, j) => (
                  <SkeletonBlock key={j} className={section.rowH} />
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
