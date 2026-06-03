import type { GeneratedMetadata, MetadataInput } from "@/types/metadata";

const hookBank = [
  "결국 밝혀진 진실",
  "이건 예상 못 했다",
  "현장 초토화",
  "딱 3분만 보세요",
  "반응이 완전히 갈렸다",
  "지금 봐야 하는 이유",
  "알고 보면 더 놀랍다"
];

function normalizeKeywords(keywords: string) {
  return keywords
    .split(",")
    .map((keyword) => keyword.trim())
    .filter(Boolean);
}

function scoreTitle(title: string, index: number) {
  const lengthBoost = title.length >= 32 && title.length <= 58 ? 8 : 0;
  const tensionBoost = /왜|진짜|비밀|이유|순간|전략|반응/.test(title) ? 7 : 0;
  return Math.max(0, Math.min(98, 79 + lengthBoost + tensionBoost - index * 3));
}

export async function generateMetadataMock(
  input: MetadataInput
): Promise<GeneratedMetadata> {
  const topic = input.topic.trim();
  const audience = input.audience.trim();
  const keywords = normalizeKeywords(input.keywords);
  const primaryKeyword = keywords[0] ?? topic;
  const secondaryKeyword = keywords[1] ?? input.contentType;
  const toneLabel = input.tone.toLowerCase();

  const titleTemplates = [
    `${topic}: ${audience}가 지금 알아야 할 핵심 포인트`,
    `${primaryKeyword}로 조회수를 바꾸는 ${input.contentType} 전략`,
    `${topic}의 진짜 반응, 왜 사람들이 끝까지 봤을까?`,
    `${secondaryKeyword} 콘텐츠를 더 강하게 만드는 제목 공식`,
    `${audience}를 사로잡는 ${toneLabel} YouTube 메타데이터 설계`
  ];

  const tags = Array.from(
    new Set([
      primaryKeyword,
      secondaryKeyword,
      topic,
      audience,
      input.contentType,
      input.tone,
      "YouTube SEO",
      "YouTube metadata",
      "video marketing",
      "content strategy",
      "thumbnail copy",
      "shorts",
      "creator economy",
      "audience growth",
      "click through rate",
      "콘텐츠 마케팅",
      "유튜브 제목",
      "조회수 상승"
    ])
  ).slice(0, 20);

  return {
    titles: titleTemplates.map((title, index) => ({
      title,
      clickAppealScore: scoreTitle(title, index)
    })),
    description: [
      `${topic}에 대해 ${audience}가 바로 이해하고 활용할 수 있도록 핵심 흐름을 정리했습니다.`,
      "",
      `이번 ${input.contentType} 콘텐츠에서는 ${keywords.join(", ") || topic}을 중심으로 시청자가 궁금해할 포인트, 클릭을 유도하는 맥락, 끝까지 보게 만드는 메시지를 다룹니다.`,
      "",
      "콘텐츠 기획, YouTube SEO, 제목 최적화, 썸네일 카피를 고민하는 분들에게 실무적으로 도움이 되는 영상입니다.",
      "",
      `#${primaryKeyword.replace(/\s+/g, "")} #YouTubeSEO #콘텐츠마케팅`
    ].join("\n"),
    tags,
    thumbnailHooks: hookBank.slice(0, 5),
    shorts: {
      title: `${topic} 핵심만 빠르게 보기`,
      description: `${audience}를 위한 ${primaryKeyword} 핵심 요약. 긴 영상에서 가장 클릭 가치가 높은 순간만 Shorts용으로 압축했습니다.`,
      hashtags: [
        `#${primaryKeyword.replace(/\s+/g, "")}`,
        "#Shorts",
        "#YouTubeSEO",
        "#콘텐츠전략"
      ]
    }
  };
}
