import { GoogleLogin } from "@react-oauth/google";
import { ArrowRight, Flame, ShieldCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import Button from "../components/common/Button";
import Input from "../components/common/Input";
import useAuth from "../hooks/useAuth";

function redirectByRole(user, navigate) {
  if (user.role === "investor") {
    navigate("/investor/dashboard", { replace: true });
    return;
  }

  navigate("/entrepreneur/dashboard", { replace: true });
}

function Login() {
  const navigate = useNavigate();
  const { login, loginWithGoogle, loading } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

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
    <main className="grid min-h-screen bg-[#F6F7F2] lg:grid-cols-[0.9fr_1.1fr]">
      <section className="relative hidden overflow-hidden bg-[#07120D] p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#A7F36F]/15 blur-[110px]" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-emerald-400/10 blur-[120px]" />

        <Link to="/" className="relative z-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#A7F36F] text-black">
            <Flame size={21} />
          </div>
          <div>
            <p className="font-display text-2xl font-semibold">Nexora</p>
            <p className="-mt-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/35">
              Team BugZero
            </p>
          </div>
        </Link>

        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#A7F36F]/20 bg-[#A7F36F]/10 px-4 py-2 text-sm font-semibold text-[#D6FFB8]">
            <ShieldCheck size={16} />
            Secure startup workspace
          </div>

          <h1 className="max-w-xl font-display text-5xl font-semibold tracking-[-0.055em]">
            Continue your founder-investor deal flow.
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-7 text-white/55">
            Access startup concepts, investor matches, marketplace activity,
            watchlists, and focused deal conversations.
          </p>
        </div>

        <div className="relative z-10 rounded-[30px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <p className="text-sm font-semibold text-[#A7F36F]">Demo flow</p>
          <p className="mt-3 text-sm leading-7 text-white/55">
            Founder publishes FarmFresh Rescue → investor reviews match → deal
            chat starts with a use-of-funds question.
          </p>
        </div>
      </section>

      <section className="flex items-center justify-center px-4 py-10 sm:px-6 lg:px-10">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#07120D] text-[#A7F36F]">
              <Flame size={20} />
            </div>
            <p className="font-display text-2xl font-semibold">Nexora</p>
          </Link>

          <div className="rounded-4xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8">
            <h2 className="font-display text-3xl font-semibold tracking-tight">
              Welcome back
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Login to continue to your Nexora workspace.
            </p>

            {error ? (
              <div className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">
                {error}
              </div>
            ) : null}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
                className="w-full bg-[#07120D] hover:bg-black"
              >
                {loading ? "Signing in..." : "Login"}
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
                  setError("Google login was cancelled or failed.")
                }
                theme="outline"
                size="large"
                width="100%"
              />
            </div>

            <p className="mt-6 text-center text-sm text-slate-500">
              New to Nexora?{" "}
              <Link
                to="/register"
                className="font-semibold text-emerald-700 hover:underline"
              >
                Create account
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Login;
