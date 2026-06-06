"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (res.ok) {
        router.push("/admin/dashboard");
        router.refresh();
      } else {
        setError("Invalid credentials");
      }
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-background text-foreground grid place-items-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md p-8 rounded-2xl bg-surface border border-border"
      >
        <p className="font-mono-label text-primary mb-3"> \\ secure access</p>
        <h1 className="font-display text-3xl font-bold mb-1">Admin Login</h1>
        <p className="text-sm text-muted-foreground mb-8">
          Sign in to manage portfolio projects.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="border-b border-border focus-within:border-primary transition-colors">
            <label className="font-mono-label text-muted-foreground">
              Email
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="block w-full bg-transparent py-3 text-foreground outline-none"
              placeholder="admin@portfolio.com"
            />
          </div>
          <div className="border-b border-border focus-within:border-primary transition-colors">
            <label className="font-mono-label text-muted-foreground">
              Password
            </label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="block w-full bg-transparent py-3 text-foreground outline-none"
              placeholder="••••••••"
            />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <button
            type="submit"
            disabled={submitting}
            className="w-full h-12 rounded-md bg-primary text-primary-foreground font-medium glow-green hover:scale-[1.01] transition-transform disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting ? "Signing in…" : "Sign In"}
          </button>
        </form>
      </motion.div>
    </main>
  );
}
