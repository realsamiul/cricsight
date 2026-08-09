import { createFileRoute, useNavigate, useSearch, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { useAuth } from "@/hooks/useAuth";

const title = "Sign in";
const description = "Create a Cricket Match Centre account to bookmark content and get match alerts.";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>) => ({
    next: typeof search['next'] === "string" ? (search['next'] as string) : undefined,
  }),
  head: () => ({
    meta: [
      { title: `${title} — Cricket Match Centre` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Cricket Match Centre` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { next } = useSearch({ from: "/auth" });
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && user) {
      void navigate({ to: next && next.startsWith("/") ? next : "/profile" });
    }
  }, [loading, user, navigate, next]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setStatus(null);
    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: window.location.origin,
          data: { display_name: displayName || email.split("@")[0] },
        },
      });
      setStatus(error ? error.message : "Check your email to confirm your account.");
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setStatus(error.message);
    }
    setBusy(false);
  }

  async function onGoogle() {
    setStatus(null);
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin,
    });
    if (result.error) setStatus("Google sign-in failed. Please try again.");
  }

  const inputClass =
    "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-white/40 focus:outline-none";

  return (
    <main className="textured grain-overlay flex min-h-[100dvh] items-center justify-center px-4 py-16">
      <div className="relative z-10 w-full max-w-sm">
        <p className="caps text-[0.6rem] text-white/50">Account</p>
        <h1 className="font-display mt-2 text-3xl tracking-tight text-white">
          {mode === "signin" ? "Welcome back" : "Create your profile"}
        </h1>
        <p className="mt-2 text-sm text-white/60">
          Bookmark clips, stats and articles — and get alerts before your matches start.
        </p>

        <form onSubmit={onSubmit} className="mt-8 space-y-3">
          {mode === "signup" && (
            <input
              className={inputClass}
              placeholder="Display name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              autoComplete="nickname"
            />
          )}
          <input
            className={inputClass}
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
          <input
            className={inputClass}
            type="password"
            required
            minLength={6}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={mode === "signin" ? "current-password" : "new-password"}
          />
          <button
            type="submit"
            disabled={busy}
            className="caps w-full rounded-xl bg-white px-4 py-3 text-[0.7rem] font-bold text-black transition-transform duration-200 active:scale-[0.98] disabled:opacity-60"
          >
            {busy ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}
          </button>
        </form>

        <button
          type="button"
          onClick={onGoogle}
          className="caps mt-3 w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-[0.7rem] font-bold text-white transition-colors hover:bg-white/10"
        >
          Continue with Google
        </button>

        {status && <p className="mt-4 text-xs text-white/70">{status}</p>}

        <div className="mt-6 flex items-center justify-between text-[0.7rem] text-white/50">
          <button
            type="button"
            onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
            className="underline underline-offset-4 hover:text-white"
          >
            {mode === "signin" ? "Create an account" : "I already have an account"}
          </button>
          <Link to="/" className="hover:text-white">
            Back to app
          </Link>
        </div>
      </div>
    </main>
  );
}
