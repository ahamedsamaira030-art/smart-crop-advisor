import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import BrandMark from "../components/BrandMark";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    navigate("/app");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-farm-bg px-5 py-12 text-farm-ink">
      <section className="w-full max-w-sm">
        <Link to="/" className="mb-10 flex items-center justify-center gap-2 font-display text-xl font-extrabold">
          Project
        </Link>

        <div className="rounded-2xl border border-farm-line bg-farm-surface p-7 shadow-sm sm:p-9">
          <h1 className="font-display text-3xl font-extrabold tracking-tight">Welcome back</h1>
          <p className="mt-2 text-sm text-farm-muted">Log in to continue to your dashboard.</p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <label className="block text-sm font-semibold">
              Email
              <input
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-lg border border-farm-line bg-farm-bg px-3 py-3 font-normal outline-none focus:border-farm-leaf"
              />
            </label>
            <label className="block text-sm font-semibold">
              Password
              <input
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                className="mt-1.5 w-full rounded-lg border border-farm-line bg-farm-bg px-3 py-3 font-normal outline-none focus:border-farm-leaf"
              />
            </label>
            <button type="submit" className="w-full rounded-xl bg-farm-leaf px-5 py-3 font-semibold text-white transition hover:brightness-110">
              Log in
            </button>
          </form>
        </div>

        <Link to="/" className="mt-6 block text-center text-sm text-farm-muted hover:text-farm-ink">← Back to home</Link>
      </section>
    </main>
  );
}
