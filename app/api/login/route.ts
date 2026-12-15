import { NextResponse } from "next/server";
import { checkPassword, createSession, SESSION_COOKIE, SESSION_DAYS } from "@/lib/auth";

function safeNext(v: FormDataEntryValue | null): string {
  const s = typeof v === "string" ? v : "/";
  return s.startsWith("/") && !s.startsWith("//") ? s : "/";
}

/** POST /api/login (form: password, next) → sets the session cookie. */
export async function POST(req: Request) {
  const form = await req.formData();
  const next = safeNext(form.get("next"));
  const password = String(form.get("password") ?? "");

  const missing = ["APP_PASSWORD", "SESSION_SECRET"].filter((k) => (process.env[k] ?? "").length < (k === "SESSION_SECRET" ? 32 : 1));
  if (missing.length) {
    const url = new URL("/login", req.url);
    url.searchParams.set("error", "setup:" + missing.join(","));
    url.searchParams.set("next", next);
    return NextResponse.redirect(url, 303);
  }

  if (!(await checkPassword(password))) {
    await new Promise((r) => setTimeout(r, 1000)); // slow down guessing
    const url = new URL("/login", req.url);
    url.searchParams.set("error", "1");
    url.searchParams.set("next", next);
    return NextResponse.redirect(url, 303);
  }

  const res = NextResponse.redirect(new URL(next, req.url), 303);
  res.cookies.set(SESSION_COOKIE, await createSession(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 86400,
  });
  return res;
}
