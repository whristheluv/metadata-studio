import { Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  contentTypes,
  type ContentType,
  type MetadataInput,
  tones,
  type Tone
} from "@/types/metadata";

export function InputPanel({
  input,
  setInput,
  canGenerate,
  isGenerating,
  error,
  onGenerate
}: {
  input: MetadataInput;
  setInput: (input: MetadataInput) => void;
  canGenerate: boolean;
  isGenerating: boolean;
  error: string | null;
  onGenerate: () => void;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>입력 폼</CardTitle>
        <CardDescription>
          영상의 의도와 시청자를 명확히 쓸수록 더 좋은 메타데이터가 나옵니다.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-5">
        <div className="grid gap-2">
          <Label htmlFor="topic">영상 주제</Label>
          <Input
            id="topic"
            placeholder="예: 신인 K-Pop 그룹 컴백 분석"
            value={input.topic}
            onChange={(event) =>
              setInput({ ...input, topic: event.target.value })
            }
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="audience">타깃 시청자</Label>
          <Input
            id="audience"
            placeholder="예: K-Pop 팬, 음악 업계 관계자"
            value={input.audience}
            onChange={(event) =>
              setInput({ ...input, audience: event.target.value })
            }
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="keywords">주요 키워드</Label>
          <Textarea
            id="keywords"
            placeholder="예: 컴백, 퍼포먼스, 팬 반응, 쇼케이스"
            value={input.keywords}
            onChange={(event) =>
              setInput({ ...input, keywords: event.target.value })
            }
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label>콘텐츠 타입</Label>
            <Select
              value={input.contentType}
              onValueChange={(value) =>
                setInput({ ...input, contentType: value as ContentType })
              }
            >
              <SelectTrigger aria-label="콘텐츠 타입 선택">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {contentTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label>톤</Label>
            <Select
              value={input.tone}
              onValueChange={(value) =>
                setInput({ ...input, tone: value as Tone })
              }
            >
              <SelectTrigger aria-label="톤 선택">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {tones.map((tone) => (
                  <SelectItem key={tone} value={tone}>
                    {tone}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <Button disabled={!canGenerate} onClick={onGenerate}>
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          {isGenerating ? "생성 중..." : "메타데이터 생성"}
        </Button>
        {error ? (
          <p className="text-sm text-destructive">{error}</p>
        ) : null}
      </CardContent>
    </Card>
  );
}
