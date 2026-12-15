import { heightText, profile } from "./profile";
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";

// Created on first use so builds don't need the key. Reads ANTHROPIC_API_KEY from the environment.
let client: Anthropic | undefined;

export const Analysis = z.object({
  headline: z.string(),
  summary: z.string(),
  cards: z.array(
    z.object({
      kind: z.enum(["priority", "strength", "watch", "nutrition"]),
      metric: z.string().nullable(),
      title: z.string(),
      body: z.string(),
      action: z.string(),
    }),
  ),
});
export type Analysis = z.infer<typeof Analysis>;

const coachIntro = () => {
  const p = profile();
  return `You are a blunt, expert physique coach analyzing a ${p.age}-year-old, ${heightText(p.height_in)} man${p.goal ? ` building toward ${p.goal}` : ""}.`;
};
const SYSTEM_REST = `
Tiers per measurement: 0=below avg, 1=Avg man, 2=Fit, 3=Strong natural, 4=Linebacker, 5=Guts/peak. Waist and body-fat tiers reward smaller numbers.
lifts holds his key lifts from the Strong app (best estimated 1RM, last session, change, last new best); tie strength progress to size gains when it matters.
Null values were not measured yet; say so briefly instead of guessing. Use only the data given.

Write:
- headline: one punchy sentence on where he stands (max 16 words)
- summary: 2-3 sentences
- cards: 4-7 items. kind is priority | strength | watch | nutrition. metric is the exact metric key from DATA, or null. title is max 7 words. body is 1-2 sentences citing his actual numbers. action is one concrete next step.
Priorities should name the biggest gaps to the next tier relative to effort. If nutrition data is empty, make one nutrition card saying what to log.`;

export class AnalysisRefused extends Error {}

export async function analyze(brief: unknown): Promise<Analysis> {
  client ??= new Anthropic();
  const response = await client.beta.messages.parse({
    model: "claude-opus-5-5",
    max_tokens: 16000,
    // If Opus declines, the API retries on a fallback model inside the same call.
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    output_config: { effort: "medium", format: betaZodOutputFormat(Analysis) },
    system: `${coachIntro()}\n${SYSTEM_REST}`,
    messages: [{ role: "user", content: `DATA:\n${JSON.stringify(brief)}` }],
  });
  if (response.stop_reason === "refusal") throw new AnalysisRefused("Claude declined this analysis.");
  if (!response.parsed_output) throw new Error(`No structured output (stop_reason: ${response.stop_reason}).`);
  return response.parsed_output;
}
