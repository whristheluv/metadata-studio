import type { GeneratedMetadata, MetadataInput } from "@/types/metadata";

type ExportPayload = {
  input: MetadataInput;
  output: GeneratedMetadata;
};

export function toMarkdown({ input, output }: ExportPayload) {
  return `# ${input.topic}

## Brief

- Target audience: ${input.audience}
- Primary keywords: ${input.keywords}
- Content type: ${input.contentType}
- Tone: ${input.tone}

## Title Options

${output.titles
  .map(
    (item, index) =>
      `${index + 1}. ${item.title} (${item.clickAppealScore}/100 click appeal)`
  )
  .join("\n")}

## Description

${output.description}

## Tags

${output.tags.map((tag) => `- ${tag}`).join("\n")}

## Thumbnail Hooks

${output.thumbnailHooks.map((hook) => `- ${hook}`).join("\n")}

## Shorts Metadata

### Title
${output.shorts.title}

### Description
${output.shorts.description}

### Hashtags
${output.shorts.hashtags.join(" ")}
`;
}

export function toJson(payload: ExportPayload) {
  return JSON.stringify(payload, null, 2);
}

export function downloadTextFile(filename: string, content: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
