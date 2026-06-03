import { z } from "zod";
import { contentTypes, tones } from "@/types/metadata";

export const MetadataInputSchema = z.object({
  topic: z.string().trim().min(1, "영상 주제를 입력해 주세요.").max(180),
  audience: z.string().trim().min(1, "타깃 시청자를 입력해 주세요.").max(180),
  keywords: z.string().trim().min(1, "주요 키워드를 입력해 주세요.").max(500),
  contentType: z.enum(contentTypes),
  tone: z.enum(tones)
}).strict();

export const TitleSuggestionSchema = z.object({
  title: z.string().trim().min(1).max(100),
  clickAppealScore: z.number().int().min(1).max(100)
}).strict();

export const ShortsMetadataSchema = z.object({
  title: z.string().trim().min(1).max(80),
  description: z.string().trim().min(1).max(240),
  hashtags: z.array(z.string().trim().min(1)).min(3).max(8)
}).strict();

export const GeneratedMetadataSchema = z.object({
  titles: z.array(TitleSuggestionSchema).length(5),
  description: z.string().trim().min(80).max(1000),
  tags: z.array(z.string().trim().min(1)).min(15).max(20),
  thumbnailHooks: z.array(z.string().trim().min(1).max(40)).length(5),
  shorts: ShortsMetadataSchema
}).strict();

export const SavedProjectSchema = z.object({
  id: z.string(),
  name: z.string().trim().min(1),
  input: MetadataInputSchema,
  output: GeneratedMetadataSchema,
  createdAt: z.string(),
  updatedAt: z.string()
}).strict();

export const SavedProjectsSchema = z.array(SavedProjectSchema);
