import Anthropic from "@anthropic-ai/sdk";
import { isAuthed, unauthorized } from "@/lib/auth";
import { analyze, AnalysisRefused } from "@/lib/analyze";

// Opus can take a while to think; give the function room on Vercel.
export const maxDuration = 120;

/** POST /api/analyze { brief } → { result } (Claude's coaching cards). */
export async function POST(req: Request) {
  if (!(await isAuthed(req))) return unauthorized();
  const text = await req.text();
  if (text.length > 200_000) return Response.json({ error: "Too much data to analyze." }, { status: 413 });
  let brief: unknown;
  try {
    brief = JSON.parse(text).brief;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  if (!brief || typeof brief !== "object") return Response.json({ error: "Missing data." }, { status: 400 });
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ error: "ANTHROPIC_API_KEY is not set on the server." }, { status: 500 });
  }

  try {
    return Response.json({ result: await analyze(brief) });
  } catch (err) {
    console.error("Analysis failed", err);
    let msg = "Analysis failed. Try again.";
    let status = 502;
    if (err instanceof AnalysisRefused) msg = err.message;
    else if (err instanceof Anthropic.AuthenticationError) msg = "The Anthropic API key was rejected: check ANTHROPIC_API_KEY.";
    else if (err instanceof Anthropic.RateLimitError) (msg = "Too many requests right now. Try again in a minute."), (status = 429);
    else if (err instanceof Anthropic.BadRequestError && /credit/i.test(err.message))
      msg = "Your Anthropic account is out of credits (console.anthropic.com → Billing).";
    else if (err instanceof Anthropic.APIConnectionError) msg = "Couldn't reach the Anthropic API. Try again.";
    return Response.json({ error: msg }, { status });
  }
}
