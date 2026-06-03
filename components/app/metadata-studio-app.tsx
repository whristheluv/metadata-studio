"use client";

import { useEffect, useMemo, useState } from "react";
import { FolderOpen, LayoutDashboard, Plus, Sparkles } from "lucide-react";

import { generateMetadata } from "@/lib/ai/generateMetadata";
import {
  downloadTextFile,
  toJson,
  toMarkdown
} from "@/lib/export/metadataExport";
import { deleteProject, getSavedProjects, saveProject } from "@/lib/storage/projects";
import { createId } from "@/lib/utils";
import {
  type CopyTarget,
  type GeneratedMetadata,
  type MetadataInput,
  type SavedProject
} from "@/types/metadata";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dashboard } from "./dashboard";
import { InputPanel } from "./input-panel";
import { ResultsPanel } from "./results-panel";
import { SavedProjects } from "./saved-projects";
import { SidebarButton } from "./sidebar";

type View = "dashboard" | "new" | "saved";

const initialInput: MetadataInput = {
  topic: "",
  audience: "",
  keywords: "",
  contentType: "Interview",
  tone: "Informative"
};

export function MetadataStudioApp() {
  const [view, setView] = useState<View>("dashboard");
  const [projects, setProjects] = useState<SavedProject[]>([]);
  const [input, setInput] = useState<MetadataInput>(initialInput);
  const [output, setOutput] = useState<GeneratedMetadata | null>(null);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generateError, setGenerateError] = useState<string | null>(null);
  const [copied, setCopied] = useState<CopyTarget | null>(null);
  const [aiMode, setAiMode] = useState<"live" | "mock" | "checking">("checking");

  useEffect(() => {
    setProjects(getSavedProjects());
    fetch("/api/status")
      .then((res) => res.json())
      .then((data: { aiMode: "live" | "mock" }) => setAiMode(data.aiMode))
      .catch(() => setAiMode("mock"));
  }, []);

  const recentProjects = useMemo(() => projects.slice(0, 4), [projects]);

  async function handleGenerate() {
    if (!input.topic.trim() || !input.audience.trim() || !input.keywords.trim()) {
      return;
    }

    setIsGenerating(true);
    setGenerateError(null);
    try {
      const generated = await generateMetadata(input);
      setOutput(generated);
      setActiveProjectId(null);
    } catch (err) {
      setGenerateError("메타데이터 생성에 실패했습니다. 다시 시도해 주세요.");
      console.error("메타데이터 생성 실패:", err);
    } finally {
      setIsGenerating(false);
    }
  }

  function handleSaveProject() {
    if (!output) return;

    const now = new Date().toISOString();
    const project: SavedProject = {
      id: activeProjectId ?? createId(),
      name: input.topic.trim(),
      input,
      output,
      createdAt:
        projects.find((item) => item.id === activeProjectId)?.createdAt ?? now,
      updatedAt: now
    };

    setProjects(saveProject(project));
    setActiveProjectId(project.id);
    setView("saved");
  }

  function handleLoadProject(project: SavedProject) {
    setInput(project.input);
    setOutput(project.output);
    setActiveProjectId(project.id);
    setView("new");
  }

  function handleDeleteProject(projectId: string) {
    setProjects(deleteProject(projectId));
    if (projectId === activeProjectId) {
      setActiveProjectId(null);
    }
  }

  async function copyText(target: CopyTarget, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(target);
      setTimeout(() => setCopied(null), 1300);
    } catch (err) {
      console.error("클립보드 복사 실패:", err);
    }
  }

  function exportMarkdown() {
    if (!output) return;
    downloadTextFile(
      `${input.topic || "metadata-studio"}.md`,
      toMarkdown({ input, output }),
      "text/markdown;charset=utf-8"
    );
  }

  function exportJson() {
    if (!output) return;
    downloadTextFile(
      `${input.topic || "metadata-studio"}.json`,
      toJson({ input, output }),
      "application/json;charset=utf-8"
    );
  }

  const canGenerate =
    Boolean(input.topic.trim()) &&
    Boolean(input.audience.trim()) &&
    Boolean(input.keywords.trim()) &&
    !isGenerating;

  return (
    <main className="min-h-screen bg-background">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <aside className="border-b border-border bg-background/96 px-4 py-4 lg:sticky lg:top-0 lg:h-screen lg:w-72 lg:border-b-0 lg:border-r">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card">
              <Sparkles className="h-5 w-5 text-primary" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold">Metadata Studio</p>
              <p className="text-xs text-muted-foreground">
                YouTube metadata suite
              </p>
            </div>
          </div>

          <nav className="mt-8 grid gap-1" aria-label="주요 메뉴">
            <SidebarButton
              active={view === "dashboard"}
              icon={<LayoutDashboard className="h-4 w-4" />}
              label="대시보드"
              onClick={() => setView("dashboard")}
            />
            <SidebarButton
              active={view === "new"}
              icon={<Plus className="h-4 w-4" />}
              label="새 프로젝트"
              onClick={() => setView("new")}
            />
            <SidebarButton
              active={view === "saved"}
              icon={<FolderOpen className="h-4 w-4" />}
              label="저장된 프로젝트"
              onClick={() => setView("saved")}
            />
          </nav>

          <div className="mt-8 rounded-lg border border-border bg-card p-4">
            <p className="text-xs font-medium uppercase text-muted-foreground">
              Brand line
            </p>
            <p className="mt-2 text-sm leading-6">
              Create titles. Optimize clicks. Build better content.
            </p>
          </div>
        </aside>

        <section className="flex-1 studio-grid">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
            <header className="flex flex-col gap-4 rounded-lg border border-border bg-background/92 p-5 shadow-panel sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Badge className="mb-3 bg-primary/10 text-primary">
                  콘텐츠 마케터를 위한 SaaS 도구
                </Badge>
                <h1 className="text-2xl font-semibold tracking-normal sm:text-3xl">
                  Metadata Studio
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                  영상 주제, 타깃 시청자, 키워드를 입력하면 제목, 설명,
                  태그, 썸네일 훅, Shorts 메타데이터를 한 번에 생성합니다.
                </p>
              </div>
              <Button onClick={() => setView("new")}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                새 메타데이터 생성
              </Button>
            </header>

            {view === "dashboard" && (
              <Dashboard
                projects={projects}
                recentProjects={recentProjects}
                aiMode={aiMode}
                onLoad={handleLoadProject}
                onCreate={() => setView("new")}
              />
            )}

            {view === "new" && (
              <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
                <InputPanel
                  input={input}
                  setInput={setInput}
                  canGenerate={canGenerate}
                  isGenerating={isGenerating}
                  error={generateError}
                  onGenerate={handleGenerate}
                />
                <ResultsPanel
                  input={input}
                  output={output}
                  copied={copied}
                  isGenerating={isGenerating}
                  onCopy={copyText}
                  onSave={handleSaveProject}
                  onExportMarkdown={exportMarkdown}
                  onExportJson={exportJson}
                />
              </div>
            )}

            {view === "saved" && (
              <SavedProjects
                projects={projects}
                onLoad={handleLoadProject}
                onDelete={handleDeleteProject}
                onCreate={() => setView("new")}
              />
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
