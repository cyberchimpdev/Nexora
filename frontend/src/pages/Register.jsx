import { GoogleLogin } from "@react-oauth/google";
import {
  ArrowRight,
  Building2,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";

import Button from "../components/common/Button";
import Input from "../components/common/Input";
import useAuth from "../hooks/useAuth";
import logo from "../assets/logo.png";

const roles = [
  {
    value: "entrepreneur",
    title: "Founder",
    description: "Validate ideas and publish startup concepts.",
    icon: Lightbulb,
  },
  {
    value: "investor",
    title: "Investor",
    description: "Discover concepts and connect with founders.",
    icon: Building2,
  },
];

function redirectByRole(user, navigate) {
  navigate(
    user.role === "investor"
      ? "/investor/dashboard"
      : "/entrepreneur/dashboard",
    { replace: true }
  );
}

function Register() {
  const navigate = useNavigate();
  const { register, loginWithGoogle, loading } = useAuth();

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
    role: "entrepreneur",
  });

  const [error, setError] = useState("");

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (form.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    try {
      const user = await register(form);
      redirectByRole(user, navigate);
    } catch {
      setError("Registration failed. Email may already be used.");
    }
  };

  const handleGoogleSuccess = async ({ credential }) => {
    try {
      const user = await loginWithGoogle(credential, form.role);
      redirectByRole(user, navigate);
    } catch {
      setError("Google signup failed. Check your OAuth setup.");
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--surface)] text-[var(--text-primary)]">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute left-1/2 top-[-22rem] h-[46rem] w-[46rem] -translate-x-1/2 rounded-full bg-[#A7F36F]/20 blur-[170px]" />
        <div className="absolute bottom-[-18rem] right-[-16rem] h-[38rem] w-[38rem] rounded-full bg-emerald-500/10 blur-[160px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.08)_1px,transparent_1px)] bg-[size:76px_76px] opacity-20" />
      </div>

      <section className="relative z-10 grid min-h-screen place-items-center px-4 py-10">
        <div className="w-full max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="mb-8 text-center"
          >
            <Link to="/" className="inline-flex items-center justify-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--panel)] p-1 shadow-sm">
                <img
                  src={logo}
                  alt="Nexora"
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="text-left">
                <p className="font-display text-3xl font-black tracking-[-0.06em] text-[var(--text-primary)]">
                  Nexora
                </p>

                <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[var(--text-secondary)]">
                  Team BugZero
                </p>
              </div>
            </Link>

            <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-soft)] bg-[var(--panel)] px-4 py-2 text-sm font-bold text-[var(--text-secondary)] shadow-sm">
              <ShieldCheck size={15} className="text-emerald-500" />
              Role-based workspace setup
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
            className="rounded-[2.5rem] border border-[var(--border-soft)] bg-[var(--panel)]/90 p-6 shadow-[var(--shadow-soft)] backdrop-blur-3xl sm:p-8"
          >
            <div className="text-center">
              <h1 className="font-display text-4xl font-black tracking-[-0.06em] text-[var(--text-primary)]">
                Create account
              </h1>

              <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
                Choose your role and start with the right Nexora workspace.
              </p>
            </div>

            {error && (
              <div className="mt-6 rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm font-bold text-rose-500">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid gap-3 sm:grid-cols-2">
                {roles.map((role) => {
                  const Icon = role.icon;
                  const active = form.role === role.value;

                  return (
                    <button
                      key={role.value}
                      type="button"
                      onClick={() => updateField("role", role.value)}
                      className={`rounded-[1.5rem] border p-5 text-left transition duration-300 hover:-translate-y-1 ${
                        active
                          ? "border-[#A7F36F] bg-[#A7F36F]/12 shadow-[0_18px_50px_-34px_rgba(167,243,111,0.7)]"
                          : "border-[var(--border-soft)] bg-[var(--panel-soft)] hover:bg-[var(--panel)]"
                      }`}
                    >
                      <div
                        className={`mb-4 grid h-11 w-11 place-items-center rounded-2xl ${
                          active
                            ? "bg-[#A7F36F] text-black"
                            : "bg-[var(--panel)] text-[var(--text-secondary)]"
                        }`}
                      >
                        <Icon size={21} />
                      </div>

                      <h3 className="font-display text-lg font-black tracking-[-0.04em] text-[var(--text-primary)]">
                        {role.title}
                      </h3>

                      <p className="mt-2 text-xs leading-5 text-[var(--text-secondary)]">
                        {role.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              <Input
                label="Full name"
                value={form.full_name}
                onChange={(event) =>
                  updateField("full_name", event.target.value)
                }
                placeholder="Your full name"
                required
              />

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
                placeholder="Minimum 8 characters"
                required
              />

              <Button
                type="submit"
                disabled={loading}
                size="md"
                className="w-full"
              >
                {loading ? "Creating account..." : "Create account"}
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
                  setError("Google signup was cancelled or failed.")
                }
                theme="outline"
                size="large"
                width="100%"
              />
            </div>

            <p className="mt-7 text-center text-sm text-[var(--text-secondary)]">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-black text-emerald-500 transition hover:text-[#A7F36F] hover:underline"
              >
                Login
              </Link>
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

export default Register;
