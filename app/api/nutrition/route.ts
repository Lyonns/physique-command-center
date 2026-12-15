import { z } from "zod";
import { isAuthed, unauthorized } from "@/lib/auth";
import { createDay, explain } from "@/lib/notion";

const n = z.number().finite().min(0).max(100000).nullable().optional();
const Body = z
  .object({
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    weight: n,
    calories: n,
    protein: n,
    carbs: n,
    fat: n,
    notes: z.string().max(200).optional(),
  })
  .refine((b) => b.weight != null || b.calories != null, "Enter at least a weight or calories.");

/** POST /api/nutrition → adds one day to the Daily Log in Notion. */
export async function POST(req: Request) {
  if (!(await isAuthed(req))) return unauthorized();
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0]?.message ?? "Invalid entry." }, { status: 400 });
  }
  const d = parsed.data;
  const [y, m, day] = d.date.split("-").map(Number);
  const title = new Date(Date.UTC(y, m - 1, day)).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  try {
    await createDay(d, title);
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Notion save failed", err);
    return Response.json({ error: explain(err, "Daily Log") }, { status: 502 });
  }
}
