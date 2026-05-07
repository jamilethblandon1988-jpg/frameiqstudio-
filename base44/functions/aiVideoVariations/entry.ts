import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// MOCK ENDPOINT — No real AI. Returns simulated video variation data.
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    // Simulate processing delay
    await new Promise(r => setTimeout(r, 700));

    const paces = ["slow burn", "rapid-fire", "meditative", "kinetic", "rhythmic"];
    const moods = ["melancholic", "euphoric", "tense", "dreamy", "raw"];
    const styles = ["documentary", "commercial", "art-house", "social-first", "editorial"];
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

    const variations = Array.from({ length: 4 }, (_, i) => ({
      id: i + 1,
      title: `AI Video-Aware Variation ${i + 1}`,
      pacing: pick(paces),
      mood: pick(moods),
      style: pick(styles),
      description: `A ${pick(styles)} edit with ${pick(paces)} pacing and ${pick(moods)} mood, leveraging the video's existing scene structure.`,
    }));

    return Response.json({ success: true, variations, mode: "simulation" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});