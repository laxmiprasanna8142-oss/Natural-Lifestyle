export interface StructuredSlideDraft {
  id: string;
  order: number;
  layoutType: string;
  title: string;
  subtitle?: string;
  summary: string;
  keyPoints: string[];
  practicalTip?: string;
  illustrationKey?: string;
  narrationScript: string;
  durationFallbackSec: number;
}

export async function organizeWithGemini(params: {
  title: string;
  rawContent: string;
  categoryName: string;
  apiKey: string;
}): Promise<StructuredSlideDraft[]> {
  const prompt = `You are a clinical health education editor for a hospital digital signage display called "Natural Lifestyle".
Convert the administrator-provided health text below into a JSON array of concise, television-friendly slides.

STRICT MEDICAL SAFETY RULES:
1. Preserve the exact medical meaning of the administrator's content.
2. NEVER invent statistics, percentages, or clinical claims not present in the source text.
3. NEVER diagnose individuals or claim symptoms alone confirm a disease.
4. Keep bullet points short (max 3-4 bullets, under 15 words each) for readability from 10 feet away.
5. Write warm, clear, professional spoken narration scripts (2-4 sentences per slide).
6. Output ONLY valid JSON (an array of slide objects) with fields:
   id, order, layoutType (intro|educational|explainer|action|myth_fact|did_you_know|habit|knowledge_check|references),
   title, subtitle, summary, keyPoints (string[]), practicalTip, illustrationKey (sleep|heart|liver|nutrition|mental|fitness|lifestyle|women|preventive|workplace),
   narrationScript, durationFallbackSec (number).

Topic Title: ${params.title}
Category: ${params.categoryName}

Administrator Content:
${params.rawContent}`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
    params.apiKey
  )}`;

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Gemini API error (${res.status}): ${errText}`);
  }

  const json = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };

  const rawText = json.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
  const parsed = JSON.parse(rawText) as StructuredSlideDraft[];
  return parsed.map((slide, idx) => ({
    ...slide,
    id: slide.id || `slide-${Date.now()}-${idx + 1}`,
    order: idx + 1,
    keyPoints: Array.isArray(slide.keyPoints) ? slide.keyPoints.slice(0, 4) : [],
    durationFallbackSec: Number(slide.durationFallbackSec) || 18,
  }));
}
