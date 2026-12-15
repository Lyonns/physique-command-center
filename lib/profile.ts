// Who the dashboard is for. Set these per deployment (env vars), not in code.
export interface Profile {
  height_in: number;
  age: number;
  label: string; // short header text, e.g. "Guts / linebacker build"
  goal: string; // one sentence for the AI coach, e.g. "a lean 240 lb linebacker physique"
}

const numIn = (v: string | undefined, lo: number, hi: number, dflt: number) => {
  const n = Number(v);
  return v && Number.isFinite(n) && n >= lo && n <= hi ? n : dflt;
};

/** Whole years since a YYYY-MM-DD birthday, or null if it isn't a valid date. */
function ageFrom(birth: string | undefined): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec((birth ?? "").trim());
  if (!m) return null;
  const [y, mo, d] = m.slice(1).map(Number);
  const now = new Date();
  const age = now.getFullYear() - y - (now.getMonth() + 1 < mo || (now.getMonth() + 1 === mo && now.getDate() < d) ? 1 : 0);
  return age >= 13 && age <= 99 ? age : null;
}

export function profile(): Profile {
  return {
    height_in: numIn(process.env.PROFILE_HEIGHT_IN, 48, 96, 70),
    // PROFILE_BIRTHDATE (YYYY-MM-DD) keeps the age current; PROFILE_AGE is the fallback.
    age: ageFrom(process.env.PROFILE_BIRTHDATE) ?? numIn(process.env.PROFILE_AGE, 13, 99, 30),
    label: (process.env.PROFILE_LABEL ?? "").slice(0, 60),
    goal: (process.env.PROFILE_GOAL ?? "").slice(0, 300),
  };
}

export const heightText = (h: number) => `${Math.floor(h / 12)}'${Math.round(h % 12)}"`;
