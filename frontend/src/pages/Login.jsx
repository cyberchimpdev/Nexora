import { GoogleLogin } from "@react-oauth/google";
import { ArrowRight, Flame, ShieldCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";

import Button from "../components/common/Button";
import Input from "../components/common/Input";
import useAuth from "../hooks/useAuth";

function redirectByRole(user, navigate) {
  navigate(
    user.role === "investor" ? "/investor/dashboard" : "/entrepreneur/dashboard",
    { replace: true },
  );
}

const leftVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.55 } },
};

const rightVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.55, delay: 0.12 } },
};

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
    <main className="grid min-h-screen bg-slate-50 lg:grid-cols-[0.96fr_1.04fr]">
      <motion.section
        variants={leftVariants}
        initial="hidden"
        animate="visible"
        className="hidden overflow-hidden bg-[#07120D] p-12 text-white lg:flex lg:flex-col lg:justify-between"
      >
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#A7F36F]/15 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

        <Link to="/" className="relative z-10 flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: 10, scale: 1.06 }}
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#A7F36F] text-black"
          >
            <Flame size={24} />
          </motion.div>
          <div>
            <p className="font-display text-2xl font-bold">Nexora</p>
            <p className="-mt-1 text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">
              Team BugZero
            </p>
          </div>
        </Link>

        <div className="relative z-10 max-w-xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#A7F36F]/20 bg-[#A7F36F]/10 px-4 py-2 text-sm font-semibold text-[#D6FFB8]">
            <ShieldCheck size={17} />
            Secure startup workspace
          </div>

          <h1 className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
            Continue your founder-investor deal flow.
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-7 text-white/60">
            Access startup concepts, investor matches, marketplace activity,
            watchlists, and focused deal conversations in one place.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              "Faster review cycles",
              "Clear investor signals",
              "Focused conversations",
              "Simple workspace navigation",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm text-white/70"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 rounded-[28px] border border-white/10 bg-white/6 p-6 backdrop-blur-lg">
          <p className="text-sm font-bold text-emerald-300">Demo Flow</p>
          <p className="mt-3 text-sm leading-7 text-white/60">
            Founder publishes FarmFresh Rescue → investor reviews match → deal
            chat starts with a use-of-funds question.
          </p>
        </div>
      </motion.section>

      <motion.section
        variants={rightVariants}
        initial="hidden"
        animate="visible"
        className="flex items-center justify-center px-4 py-10 sm:px-6 lg:px-12"
      >
        <div className="w-full max-w-md">
          <Link to="/" className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#07120D] text-[#A7F36F]">
              <Flame size={22} />
            </div>
            <p className="font-display text-2xl font-bold">Nexora</p>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="card p-8"
          >
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
              Welcome back
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Login to continue to your Nexora workspace.
            </p>

            {error ? (
              <div className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
                {error}
              </div>
            ) : null}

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
                onChange={(event) => updateField("password", event.target.value)}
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
              <div className="h-px flex-1 bg-slate-300" />
              <span className="text-xs font-semibold text-slate-500">OR</span>
              <div className="h-px flex-1 bg-slate-300" />
            </div>

            <div className="flex justify-center">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => setError("Google login was cancelled or failed.")}
                theme="outline"
                size="large"
                width="100%"
              />
            </div>

            <p className="mt-7 text-center text-sm text-slate-600">
              New to Nexora?{" "}
              <Link
                to="/register"
                className="font-bold text-emerald-600 transition hover:text-emerald-700 hover:underline"
              >
                Create account
              </Link>
            </p>
          </motion.div>
        </div>
      </motion.section>
    </main>
  );
}

export default Login;
