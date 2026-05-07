import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// MOCK ENDPOINT — No real AI. Returns simulated creative recommendations.
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    // Simulate processing delay
    await new Promise(r => setTimeout(r, 500));

    const recommendations = [
      { tag: "Pacing", text: "Your pacing drops at 0:20 — consider a tighter cut to maintain energy.", priority: "high" },
      { tag: "Hook", text: "The hook is weak — try a stronger visual opener in the first 2 seconds.", priority: "high" },
      { tag: "Color", text: "Color palette is flat — add contrast or neon accents to pop on mobile.", priority: "medium" },
      { tag: "Motion", text: "Motion is low between 0:10–0:15 — add a dynamic shot for energy.", priority: "medium" },
      { tag: "Retention", text: "Viewers likely drop at 0:20 — place a re-engagement moment here.", priority: "low" },
    ];

    const insights = {
      hookScore: Math.floor(50 + Math.random() * 40),
      retentionAvg: Math.floor(60 + Math.random() * 25),
      pacingScore: Math.floor(55 + Math.random() * 35),
      colorDiversity: Math.floor(40 + Math.random() * 50),
    };

    return Response.json({ success: true, recommendations, insights, mode: "simulation" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});