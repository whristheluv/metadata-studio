import Anthropic from "@anthropic-ai/sdk";

import type { MetadataInput } from "@/types/metadata";
import { GeneratedMetadataSchema, MetadataInputSchema } from "@/lib/schema";
import { generateMetadataMock } from "@/lib/ai/mock";

function getAnthropicClient() {
  const apiKey = process.env.ANTHROPIC_API_KEY?.trim();
  if (!apiKey || apiKey === "your_api_key_here") return null;

  return new Anthropic({ apiKey });
}

function buildPrompt(input: MetadataInput): string {
  const keywords = input.keywords
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean);

  return `Generate YouTube metadata for this video:

Topic: ${input.topic}
Target Audience: ${input.audience}
Keywords: ${keywords.join(", ")}
Content Type: ${input.contentType}
Tone: ${input.tone}

Return ONLY this JSON structure — no markdown fences, no explanation, valid JSON only:
{
  "titles": [
    {"title": "...", "clickAppealScore": 88},
    {"title": "...", "clickAppealScore": 83},
    {"title": "...", "clickAppealScore": 78},
    {"title": "...", "clickAppealScore": 73},
    {"title": "...", "clickAppealScore": 68}
  ],
  "description": "150-300 char SEO description with natural keyword integration",
  "tags": ["tag1", "tag2"],
  "thumbnailHooks": ["훅1", "훅2", "훅3", "훅4", "훅5"],
  "shorts": {
    "title": "Short title under 60 chars",
    "description": "80-120 char description",
    "hashtags": ["#tag1", "#tag2", "#tag3", "#tag4"]
  }
}

Rules:
- Write all content in Korean unless the topic or keywords are English
- Exactly 5 titles with varying styles and click appeal scores (60-98, decreasing)
- 15-20 tags mixing Korean and English keywords
- Thumbnail hooks: short punchy Korean phrases (2-5 words each)
- Click appeal scores should reflect genuine click-worthiness`;
}

export async function POST(request: Request) {
  let input: MetadataInput;
  try {
    const body = await request.json();
    const parsed = MetadataInputSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json(
        {
          error: "Invalid metadata input",
          issues: parsed.error.issues.map((issue) => ({
            path: issue.path.join("."),
            message: issue.message
          }))
        },
        { status: 400 }
      );
    }

    input = parsed.data;
  } catch {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }

  const anthropic = getAnthropicClient();

  if (!anthropic) {
    const mockResult = GeneratedMetadataSchema.parse(
      await generateMetadataMock(input)
    );
    return Response.json(mockResult);
  }

  try {
    const message = await anthropic.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 1500,
      system:
        "You are a YouTube metadata specialist. Return only valid JSON — no markdown, no explanation.",
      messages: [{ role: "user", content: buildPrompt(input) }]
    });

    const text =
      message.content[0].type === "text" ? message.content[0].text.trim() : "";
    const raw = JSON.parse(text);
    const result = GeneratedMetadataSchema.parse(raw);

    return Response.json(result);
  } catch (err) {
    console.error("Claude API error, falling back to mock:", err);
    const mockResult = GeneratedMetadataSchema.parse(
      await generateMetadataMock(input)
    );
    return Response.json(mockResult);
  }
}
