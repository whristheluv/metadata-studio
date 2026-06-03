import type { GeneratedMetadata, MetadataInput } from "@/types/metadata";

export async function generateMetadata(
  input: MetadataInput
): Promise<GeneratedMetadata> {
  const response = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input)
  });

  if (!response.ok) {
    throw new Error(`메타데이터 생성 요청 실패: ${response.status}`);
  }

  return response.json() as Promise<GeneratedMetadata>;
}
