import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// MOCK ENDPOINT — No real AI. Returns simulated prompt data.
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    const { description, style } = await req.json();

    // Simulate processing delay
    await new Promise(r => setTimeout(r, 600));

    const adjectives = ["ultra-cinematic", "visually stunning", "high-contrast", "emotionally charged", "fast-paced"];
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

    const prompts = Array.from({ length: 3 }, (_, i) => ({
      id: i + 1,
      text: `[Simulated AI] ${pick(adjectives)} ${style?.toLowerCase() || "cinematic"} video: ${description || "a compelling visual story"}. Generated variation ${i + 1}.`,
      style: style || "Cinematic",
      confidence: Math.floor(75 + Math.random() * 20),
    }));

    return Response.json({ success: true, prompts, mode: "simulation" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});