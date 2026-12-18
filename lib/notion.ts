// Server-only Notion access through the official REST API.
// Rows are flattened to the same shape the dashboard already reads
// (e.g. { "date:Date:start": "2026-12-14", "Weight (lb)": 157, "Type": "Monthly" }).

const NOTION_VERSION = "2025-09-03";
const API = "https://api.notion.com/v1";

/** Env var holding each table's Notion data source ID (see README: "Find your table IDs"). */
export const SOURCE_ENV = {
  log: "NOTION_BODY_LOG_ID", // Body Log
  sc: "NOTION_SCORECARD_ID", // Physique Scorecard
  bm: "NOTION_BENCHMARKS_ID", // Benchmark Builds
  nu: "NOTION_DAILY_LOG_ID", // Daily Log (food + weight)
  li: "NOTION_LIFT_LOG_ID", // Lift Log (Strong app import)
  pr: "NOTION_PROTOCOLS_ID", // Compounds & Cycles (optional)
} as const;
/** Tables the dashboard works without: with no ID set they read as empty instead of failing. */
const OPTIONAL = new Set<string>(["pr"]);
export const SOURCES = Object.fromEntries(
  Object.entries(SOURCE_ENV).map(([k, env]) => [k, (process.env[env] ?? "").trim()]),
) as Record<keyof typeof SOURCE_ENV, string>;

export type SourceKey = keyof typeof SOURCE_ENV;
export const SOURCE_NAMES: Record<SourceKey, string> = {
  log: "Body Log",
  sc: "Physique Scorecard",
  bm: "Benchmark Builds",
  nu: "Daily Log",
  li: "Lift Log",
  pr: "Compounds & Cycles",
};

type Row = Record<string, string | number | boolean | null>;

export class NotionError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
  ) {
    super(message);
  }
}

function token(): string {
  const t = process.env.NOTION_TOKEN;
  if (!t) throw new NotionError(500, "missing_token", "NOTION_TOKEN is not set on the server.");
  return t;
}

async function notion(path: string, body: unknown): Promise<any> {
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token()}`,
      "Notion-Version": NOTION_VERSION,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new NotionError(res.status, json.code ?? "error", json.message ?? `Notion HTTP ${res.status}`);
  return json;
}

const plain = (arr: any[] | undefined) => (arr ?? []).map((t) => t.plain_text ?? "").join("");

function flatten(props: Record<string, any>): Row {
  const row: Row = {};
  for (const [name, p] of Object.entries(props)) {
    switch (p.type) {
      case "number":
        row[name] = p.number;
        break;
      case "title":
        row[name] = plain(p.title);
        break;
      case "rich_text":
        row[name] = plain(p.rich_text);
        break;
      case "select":
        row[name] = p.select?.name ?? null;
        break;
      case "status":
        row[name] = p.status?.name ?? null;
        break;
      case "checkbox":
        row[name] = p.checkbox;
        break;
      case "date":
        row[name] = p.date?.start ?? null;
        row[`date:${name}:start`] = p.date?.start ?? null;
        break;
      case "formula": {
        const f = p.formula ?? {};
        row[name] = f.type === "date" ? (f.date?.start ?? null) : (f[f.type] ?? null);
        break;
      }
      // relations, files, rollups etc. are not used by the dashboard
    }
  }
  return row;
}

/** Every row of one data source, following pagination. */
export async function queryAll(key: SourceKey): Promise<Row[]> {
  if (!SOURCES[key] && OPTIONAL.has(key)) return [];
  if (!SOURCES[key]) throw new NotionError(500, "missing_id", `${SOURCE_ENV[key]} is not set on the server.`);
  const rows: Row[] = [];
  let cursor: string | undefined;
  do {
    const page = await notion(`/data_sources/${SOURCES[key]}/query`, {
      page_size: 100,
      ...(cursor ? { start_cursor: cursor } : {}),
    });
    for (const r of page.results ?? []) if (r.properties) rows.push(flatten(r.properties));
    cursor = page.has_more ? page.next_cursor : undefined;
  } while (cursor);
  return rows;
}

export interface DayEntry {
  date: string; // YYYY-MM-DD
  weight?: number | null;
  calories?: number | null;
  protein?: number | null;
  carbs?: number | null;
  fat?: number | null;
  notes?: string;
}

/** Add one row to the Daily Log (food + weight). */
export async function createDay(d: DayEntry, title: string) {
  const num = (v: number | null | undefined) => (v == null ? undefined : { number: v });
  const properties: Record<string, unknown> = {
    Day: { title: [{ text: { content: title } }] },
    Date: { date: { start: d.date } },
  };
  const nums: [string, number | null | undefined][] = [
    ["Weight (lb)", d.weight],
    ["Calories", d.calories],
    ["Protein (g)", d.protein],
    ["Carbs (g)", d.carbs],
    ["Fat (g)", d.fat],
  ];
  for (const [k, v] of nums) if (num(v)) properties[k] = num(v);
  if (d.notes) properties.Notes = { rich_text: [{ text: { content: d.notes } }] };
  return notion("/pages", { parent: { type: "data_source_id", data_source_id: SOURCES.nu }, properties });
}

/** A short, human message for the dashboard's status line. */
export function explain(err: unknown, table?: string): string {
  if (err instanceof NotionError) {
    if (err.code === "missing_token" || err.code === "missing_id") return err.message;
    if (err.status === 401) return "Notion rejected the token: check NOTION_TOKEN.";
    if (err.status === 404 || err.code === "object_not_found")
      return `${table ?? "A table"} isn't shared with the Notion integration (add it under the page's Connections).`;
    if (err.status === 429) return "Notion is rate-limiting: try again in a minute.";
    return `Notion error on ${table ?? "a table"}: ${err.message}`.slice(0, 200);
  }
  return `Couldn't reach Notion${table ? ` for ${table}` : ""}.`;
}
