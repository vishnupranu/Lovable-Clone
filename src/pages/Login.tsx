import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "../components/Logo";
import { useAuth } from "../auth/AuthContext";
import { DEMO_CREDENTIALS } from "../auth/types";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo =
    (location.state as { from?: string } | null)?.from || "/build";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = login(email, password);
    if (result.ok) {
      navigate(redirectTo, { replace: true });
    } else {
      setError(result.error);
    }
  };

  const fillDemo = () => {
    setEmail(DEMO_CREDENTIALS.email);
    setPassword(DEMO_CREDENTIALS.password);
    setError("");
  };

  return (
    <div className="hero-gradient flex min-h-screen flex-col">
      <div className="container-x flex h-16 items-center">
        <Logo />
      </div>

      <div className="flex flex-1 items-center justify-center px-5 pb-16">
        <div className="w-full max-w-md">
          <div className="rounded-3xl border border-line bg-white/90 p-8 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.35)] backdrop-blur">
            <h1 className="text-2xl font-bold tracking-tight">Log in to Lovable</h1>
            <p className="mt-1 text-sm text-muted">Welcome back. Sign in to start building.</p>

            <button
              type="button"
              onClick={fillDemo}
              className="mt-5 w-full rounded-xl border border-line bg-cream px-4 py-2.5 text-left text-xs text-ink/70 transition hover:bg-cream/70"
            >
              <span className="font-semibold text-ink">Demo admin account</span> — click to
              fill: {DEMO_CREDENTIALS.email} / {DEMO_CREDENTIALS.password}
            </button>

            <form onSubmit={submit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-medium">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-ink"
                  required
                />
              </div>
              <div>
                <label htmlFor="password" className="mb-1 block text-sm font-medium">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-ink"
                  required
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-600"
                >
                  {error}
                </div>
              )}

              <button type="submit" className="btn-dark w-full py-3 text-base">
                Log in
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-muted">
              Don't have an account?{" "}
              <Link to="/login" className="font-medium text-ink underline">
                Sign up
              </Link>
            </p>
          </div>
          <p className="mt-4 text-center text-xs text-ink/60">
            Demo only — credentials are checked in the browser, no real backend.
          </p>
        </div>
      </div>
    </div>
  );
}
