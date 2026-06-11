import { GoogleLogin } from "@react-oauth/google";
import { ArrowRight, Building2, Flame, Lightbulb } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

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
  if (user.role === "investor") {
    navigate("/investor/dashboard", { replace: true });
    return;
  }

  navigate("/entrepreneur/dashboard", { replace: true });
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
    <main className="grid min-h-screen bg-[#F6F7F2] lg:grid-cols-[1.08fr_0.92fr]">
      <section className="flex items-center justify-center px-4 py-10 sm:px-6 lg:px-10">
        <div className="w-full max-w-lg">
          <Link to="/" className="mb-8 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#07120D] text-[#A7F36F]">
              <Flame size={20} />
            </div>
            <p className="font-display text-2xl font-semibold">Nexora</p>
          </Link>

          <div className="rounded-4xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8">
            <h1 className="font-display text-3xl font-semibold tracking-tight">
              Create your workspace
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Choose your role and start with the correct dashboard.
            </p>

            {error ? (
              <div className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">
                {error}
              </div>
            ) : null}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid gap-3 sm:grid-cols-2">
                {roles.map((role) => {
                  const Icon = role.icon;
                  const active = form.role === role.value;

                  return (
                    <button
                      key={role.value}
                      type="button"
                      onClick={() => updateField("role", role.value)}
                      className={`rounded-3xl border p-4 text-left transition ${
                        active
                          ? "border-[#8EEA5A] bg-[#F0FFE3] ring-4 ring-[#8EEA5A]/20"
                          : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      <div
                        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-2xl ${
                          active
                            ? "bg-[#07120D] text-[#A7F36F]"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        <Icon size={21} />
                      </div>

                      <h3 className="font-display text-lg font-semibold">
                        {role.title}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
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
                className="w-full bg-[#07120D] hover:bg-black"
              >
                {loading ? "Creating account..." : "Create account"}
                <ArrowRight size={17} />
              </Button>
            </form>

            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-xs font-semibold text-slate-400">OR</span>
              <div className="h-px flex-1 bg-slate-200" />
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

            <p className="mt-6 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-emerald-700 hover:underline"
              >
                Login
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="relative hidden overflow-hidden bg-[#07120D] p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#A7F36F]/15 blur-[110px]" />
        <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-emerald-400/10 blur-[120px]" />

        <div className="relative z-10 rounded-[34px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <p className="text-sm font-semibold text-[#A7F36F]">
            Startup concept preview
          </p>

          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight">
            FarmFresh Rescue
          </h2>

          <p className="mt-4 text-sm leading-7 text-white/55">
            Vegetable rescue and delivery network helping farmers reduce waste
            and reach nearby buyers.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            {[
              ["86", "Feasibility"],
              ["82", "Market"],
              ["78", "Readiness"],
              ["88", "Impact"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-black/20 p-4"
              >
                <p className="font-display text-3xl font-semibold text-[#A7F36F]">
                  {value}
                </p>
                <p className="mt-1 text-xs text-white/40">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10">
          <h2 className="max-w-lg font-display text-5xl font-semibold tracking-[-0.055em]">
            Start with the right role.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/55">
            Founders analyze and publish concepts. Investors discover startups,
            save watchlists, and begin focused deal chats.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Register;
