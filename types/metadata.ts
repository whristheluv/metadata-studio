export const contentTypes = [
  "Interview",
  "Variety Show",
  "Entertainment",
  "K-Pop",
  "Shorts",
  "News",
  "Gaming",
  "Podcast",
  "Vlog"
] as const;

export const tones = [
  "Informative",
  "Exciting",
  "Emotional",
  "Click-worthy",
  "Professional"
] as const;

export type ContentType = (typeof contentTypes)[number];
export type Tone = (typeof tones)[number];

export type MetadataInput = {
  topic: string;
  audience: string;
  keywords: string;
  contentType: ContentType;
  tone: Tone;
};

export type TitleSuggestion = {
  title: string;
  clickAppealScore: number;
};

export type ShortsMetadata = {
  title: string;
  description: string;
  hashtags: string[];
};

export type GeneratedMetadata = {
  titles: TitleSuggestion[];
  description: string;
  tags: string[];
  thumbnailHooks: string[];
  shorts: ShortsMetadata;
};

export type SavedProject = {
  id: string;
  name: string;
  input: MetadataInput;
  output: GeneratedMetadata;
  createdAt: string;
  updatedAt: string;
};

export type CopyTarget =
  | "titles"
  | "description"
  | "tags"
  | "hooks"
  | "shorts"
  | "all";
