import { isAuthed, unauthorized } from "@/lib/auth";
import { profile } from "@/lib/profile";
import { explain, queryAll, SOURCE_NAMES, SOURCES, type SourceKey } from "@/lib/notion";

export const dynamic = "force-dynamic";

/** GET /api/data → { data: { log, sc, bm, nu, li }, errors: { key: message } } */
export async function GET(req: Request) {
  if (!(await isAuthed(req))) return unauthorized();
  const keys = Object.keys(SOURCES) as SourceKey[];
  const results = await Promise.allSettled(keys.map((k) => queryAll(k)));
  const data: Partial<Record<SourceKey, unknown[]>> = {};
  const errors: Partial<Record<SourceKey, string>> = {};
  results.forEach((r, i) => {
    const k = keys[i];
    if (r.status === "fulfilled") data[k] = r.value;
    else {
      console.error(`Notion ${k} failed`, r.reason);
      errors[k] = explain(r.reason, SOURCE_NAMES[k]);
    }
  });
  if (!Object.keys(data).length) {
    return Response.json({ error: Object.values(errors)[0] ?? "Couldn't reach Notion." }, { status: 502 });
  }
  return Response.json({ data, errors, profile: profile() }, { headers: { "Cache-Control": "no-store" } });
}
