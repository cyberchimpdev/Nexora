import { GoogleLogin } from "@react-oauth/google";
import { ArrowRight, Building2, Flame, Lightbulb, ShieldCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";

import Button from "../components/common/Button";
import Input from "../components/common/Input";
import useAuth from "../hooks/useAuth";

const roles = [
  {
    value: "entrepreneur",
    title: "Founder",
    description: "Validate concepts and publish startup opportunities.",
    icon: Lightbulb,
  },
  {
    value: "investor",
    title: "Investor",
    description: "Discover startups and start deal conversations.",
    icon: Building2,
  },
];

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
    <main className="grid min-h-screen bg-slate-50 lg:grid-cols-[1.02fr_0.98fr]">
      <motion.section
        variants={leftVariants}
        initial="hidden"
        animate="visible"
        className="flex items-center justify-center px-4 py-10 sm:px-6 lg:px-10"
      >
        <div className="w-full max-w-lg">
          <Link to="/" className="mb-8 flex items-center gap-3">
            <motion.div
              whileHover={{ rotate: 10, scale: 1.06 }}
              className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#07120D] text-[#A7F36F]"
            >
              <Flame size={22} />
            </motion.div>
            <p className="font-display text-2xl font-bold">Nexora</p>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="card p-8"
          >
            <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">
              Create your workspace
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Choose your role and start with the correct dashboard.
            </p>

            {error ? (
              <div className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
                {error}
              </div>
            ) : null}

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
                      className={`rounded-3xl border p-5 text-left transition ${
                        active
                          ? "border-[#A7F36F] bg-[#F0FFE3] shadow-sm"
                          : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      <div
                        className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${
                          active ? "bg-[#07120D] text-[#A7F36F]" : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        <Icon size={22} />
                      </div>

                      <h3 className="font-display text-lg font-bold text-slate-900">
                        {role.title}
                      </h3>
                      <p className="mt-2 text-xs leading-5 text-slate-600">
                        {role.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              <Input
                label="Full name"
                value={form.full_name}
                onChange={(event) => updateField("full_name", event.target.value)}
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
                onChange={(event) => updateField("password", event.target.value)}
                placeholder="Minimum 8 characters"
                required
              />

              <Button type="submit" disabled={loading} size="md" className="w-full">
                {loading ? "Creating account..." : "Create account"}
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
                onError={() => setError("Google signup was cancelled or failed.")}
                theme="outline"
                size="large"
                width="100%"
              />
            </div>

            <p className="mt-7 text-center text-sm text-slate-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-emerald-600 transition hover:text-emerald-700 hover:underline"
              >
                Login
              </Link>
            </p>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        variants={rightVariants}
        initial="hidden"
        animate="visible"
        className="relative hidden overflow-hidden bg-[#07120D] p-12 text-white lg:flex lg:flex-col lg:justify-between"
      >
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#A7F36F]/15 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        <div className="relative z-10 rounded-[28px] border border-white/10 bg-white/6 p-7 backdrop-blur-lg">
          <p className="text-sm font-bold text-emerald-300">Startup Concept Preview</p>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight">
            FarmFresh Rescue
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/60">
            Vegetable rescue and delivery network helping farmers reduce waste
            and reach nearby buyers sustainably.
          </p>

          <div className="mt-7 grid grid-cols-2 gap-3">
            {[
              ["86", "Feasibility"],
              ["82", "Market"],
              ["78", "Readiness"],
              ["88", "Impact"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-white/6 p-4 backdrop-blur"
              >
                <p className="font-display text-3xl font-bold text-[#A7F36F]">{value}</p>
                <p className="mt-1 text-xs text-white/50">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-3 rounded-3xl border border-white/10 bg-white/6 p-5 backdrop-blur-lg">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#A7F36F] text-black">
            <ShieldCheck size={18} />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Role-based onboarding</p>
            <p className="text-xs text-white/50">
              Founders and investors land in the right workspace automatically.
            </p>
          </div>
        </div>
      </motion.section>
    </main>
  );
}

export default Register;
