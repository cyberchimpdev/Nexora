import { GoogleLogin } from "@react-oauth/google";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";

import Button from "../components/common/Button";
import Input from "../components/common/Input";
import useAuth from "../hooks/useAuth";
import logo from "../assets/logo.png";

function redirectByRole(user, navigate) {
  navigate(
    user.role === "investor"
      ? "/investor/dashboard"
      : "/entrepreneur/dashboard",
    { replace: true },
  );
}

function Login() {
  const navigate = useNavigate();
  const { login, loginWithGoogle, loading } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const user = await login(form);
      redirectByRole(user, navigate);
    } catch {
      setError("Invalid email or password.");
    }
  };

  const handleGoogleSuccess = async ({ credential }) => {
    try {
      const user = await loginWithGoogle(credential);
      redirectByRole(user, navigate);
    } catch {
      setError("Google login failed. Check your OAuth setup.");
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--surface)] text-[var(--text-primary)]">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute left-1/2 top-88 h-184 w-184 -translate-x-1/2 rounded-full bg-[#A7F36F]/20 blur-[170px]" />
        <div className="absolute bottom-72 right-64 h-[38rem] w-[38rem] rounded-full bg-emerald-500/10 blur-[160px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.08)_1px,transparent_1px)] bg-[size:76px_76px] opacity-20" />
      </div>

      <section className="relative z-10 grid min-h-screen place-items-center px-4 py-10">
        <div className="w-full max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="mb-8 text-center"
          >
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-3"
            >
              <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--panel)] p-1 shadow-sm">
                <img
                  src={logo}
                  alt="Nexora"
                  className="h-full w-full object-contain"
                />
              </span>

              <span className="font-display text-3xl font-black tracking-[-0.06em] text-[var(--text-primary)]">
                Nexora
              </span>
            </Link>

            <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-soft)] bg-[var(--panel)] px-4 py-2 text-sm font-bold text-[var(--text-secondary)] shadow-sm">
              <ShieldCheck size={15} className="text-emerald-500" />
              Secure workspace access
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
            className="rounded-[2.25rem] border border-[var(--border-soft)] bg-[var(--panel)]/85 p-6 shadow-[var(--shadow-soft)] backdrop-blur-2xl sm:p-8"
          >
            <div className="text-center">
              <h1 className="font-display text-4xl font-black tracking-[-0.06em] text-[var(--text-primary)]">
                Welcome back
              </h1>

              <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
                Sign in to continue validating ideas, managing reports, and
                exploring investor conversations.
              </p>
            </div>

            {error && (
              <div className="mt-6 rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm font-bold text-rose-500">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <Input
                label="Email"
                type="email"
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                placeholder="you@example.com"
                required
              />

              <Input
                label="Password"
                type="password"
                value={form.password}
                onChange={(event) =>
                  updateField("password", event.target.value)
                }
                placeholder="Enter your password"
                required
              />

              <Button
                type="submit"
                disabled={loading}
                size="md"
                className="w-full"
              >
                {loading ? "Signing in..." : "Login"}
                <ArrowRight size={18} />
              </Button>
            </form>

            <div className="my-7 flex items-center gap-3">
              <div className="h-px flex-1 bg-[var(--border-soft)]" />
              <span className="text-xs font-black text-[var(--text-secondary)]">
                OR
              </span>
              <div className="h-px flex-1 bg-[var(--border-soft)]" />
            </div>

            <div className="flex justify-center">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() =>
                  setError("Google login was cancelled or failed.")
                }
                theme="outline"
                size="large"
                width="100%"
              />
            </div>

            <p className="mt-7 text-center text-sm text-[var(--text-secondary)]">
              New to Nexora?{" "}
              <Link
                to="/register"
                className="font-black text-emerald-500 transition hover:text-[#A7F36F] hover:underline"
              >
                Create account
              </Link>
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

export default Login;
