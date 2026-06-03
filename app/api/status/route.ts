export function GET() {
  const apiKey = process.env.ANTHROPIC_API_KEY?.trim();

  return Response.json({
    aiMode: apiKey && apiKey !== "your_api_key_here" ? "live" : "mock"
  });
}
