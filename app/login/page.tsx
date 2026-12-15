export const metadata = { title: "Sign in · Physique command center" };

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string; next?: string }> }) {
  const { error, next } = await searchParams;
  return (
    <main style={{ minHeight: "100dvh", display: "grid", placeItems: "center", padding: 16 }}>
      <form method="post" action="/api/login" className="panel" style={{ width: "min(380px,100%)", padding: 24, display: "grid", gap: 14 }}>
        <div className="brand">
          <div className="reactor" />
          <div>
            <b>Physique command center</b>
          </div>
        </div>
        <label style={{ display: "grid", gap: 6, fontSize: 14, color: "var(--mut)" }}>
          Password
          <input
            name="password"
            type="password"
            autoComplete="current-password"
            required
            autoFocus
            style={{ minHeight: 44, borderRadius: 10, border: "1px solid var(--ln2)", background: "var(--p)", padding: "0 12px", fontSize: 16 }}
          />
        </label>
        <input type="hidden" name="next" value={next ?? "/"} />
        {error ? (
          <p role="alert" style={{ margin: 0, color: "var(--hot)", fontSize: 14 }}>
            {error.startsWith("setup:")
              ? `Server setup incomplete: ${error.slice(6).split(",").join(" and ")} ${error.includes(",") ? "are" : "is"} missing (SESSION_SECRET needs 32+ characters).`
              : "Wrong password."}
          </p>
        ) : null}
        <button className="btn hot" type="submit">
          Sign in
        </button>
      </form>
    </main>
  );
}
