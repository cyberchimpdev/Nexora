import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  CheckCircle2,
  CircleDollarSign,
  Flame,
  Handshake,
  Layers3,
  Menu,
  MessageCircle,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Concept Analyzer",
    text: "Convert raw business ideas into structured startup reports.",
  },
  {
    icon: TrendingUp,
    title: "Readiness Scores",
    text: "Score feasibility, market, risk, impact, and investment readiness.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Investor Marketplace",
    text: "Let investors filter concepts by budget, category, location, and risk.",
  },
  {
    icon: MessageCircle,
    title: "Deal Chat",
    text: "Start focused conversations linked to a specific startup concept.",
  },
];

const pipeline = [
  { label: "Idea", value: "Founder input", icon: Sparkles },
  { label: "Score", value: "Readiness report", icon: BarChart3 },
  { label: "Publish", value: "Marketplace", icon: Layers3 },
  { label: "Chat", value: "Investor room", icon: Handshake },
];

function Landing() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#F6F7F2] text-slate-950">
      <section id="hero" className="relative bg-[#07120D] text-white">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-40 -top-40 h-105 w-105 rounded-full bg-[#8EEA5A]/14 blur-[120px]" />
          <div className="absolute -right-40 top-20 h-105 w-105 rounded-full bg-emerald-400/10 blur-[120px]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-size-[72px_72px]" />
        </div>

        <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#07120D]/85 backdrop-blur-2xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
            <a href="#hero" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#8EEA5A] text-black">
                <Flame size={20} />
              </div>
              <div>
                <p className="font-display text-2xl font-semibold tracking-tight">
                  Nexora
                </p>
                <p className="-mt-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/35">
                  Team BugZero
                </p>
              </div>
            </a>

            <div className="hidden items-center gap-7 rounded-full border border-white/10 bg-white/4 px-5 py-2.5 text-sm font-medium text-white/60 md:flex">
              <a href="#pipeline" className="hover:text-white">
                Pipeline
              </a>
              <a href="#features" className="hover:text-white">
                Features
              </a>
              <a href="#users" className="hover:text-white">
                Users
              </a>
              <a href="#demo" className="hover:text-white">
                Demo
              </a>
            </div>

            <div className="hidden items-center gap-3 md:flex">
              <Link
                to="/login"
                className="rounded-full border border-white/15 px-5 py-2 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-[#8EEA5A] px-5 py-2 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(142,234,90,.25)]"
              >
                Get started
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((value) => !value)}
              className="rounded-2xl border border-white/15 p-2 md:hidden"
            >
              {mobileOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>

          {mobileOpen ? (
            <div className="fixed left-4 right-4 top-20 z-50 rounded-3xl border border-white/10 bg-[#0C1A12] p-4 shadow-2xl md:hidden">
              <div className="grid gap-3 text-sm font-medium text-white/70">
                <a href="#pipeline">Pipeline</a>
                <a href="#features">Features</a>
                <a href="#users">Users</a>
                <a href="#demo">Demo</a>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Link
                    to="/login"
                    className="rounded-full border border-white/15 py-2 text-center"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="rounded-full bg-[#8EEA5A] py-2 text-center font-semibold text-black"
                  >
                    Register
                  </Link>
                </div>
              </div>
            </div>
          ) : null}
        </nav>

        <div className="relative z-10 mx-auto grid max-w-7xl gap-9 px-4 pb-12 pt-28 sm:px-6 md:pb-14 md:pt-32 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
          <section className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#8EEA5A]/20 bg-[#8EEA5A]/8 px-4 py-2 text-sm font-semibold text-[#C7FF9D]"
            >
              <span className="h-2 w-2 rounded-full bg-[#8EEA5A]" />
              Digital Shark Tank for early founders
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="font-display text-4xl font-semibold tracking-[-0.055em] text-white sm:text-5xl lg:text-[64px] lg:leading-[0.95]"
            >
              Build the deal room before the pitch.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className="mt-5 max-w-xl text-base leading-8 text-white/58"
            >
              Validate startup concepts, publish investor-ready opportunities,
              and start focused founder-investor conversations.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
              className="mt-7 flex flex-col gap-3 sm:flex-row"
            >
              <Link
                to="/register"
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#8EEA5A] px-6 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(142,234,90,.25)]"
              >
                Start as founder
                <ArrowRight
                  size={17}
                  className="transition group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                to="/register"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/4.5 px-6 text-sm font-medium text-white transition hover:bg-white/9"
              >
                Join as investor
                <CircleDollarSign size={17} />
              </Link>
            </motion.div>

            <div className="mt-8 grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["4", "Scores"],
                ["7-day", "Plan"],
                ["92%", "Match"],
                ["SDG 8", "Impact"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/10 bg-white/4 p-3"
                >
                  <p className="font-display text-xl font-semibold text-[#8EEA5A]">
                    {value}
                  </p>
                  <p className="mt-1 text-xs text-white/40">{label}</p>
                </div>
              ))}
            </div>
          </section>

          <motion.section
            initial={{ opacity: 0, y: 26, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.18, duration: 0.65, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-[34px] bg-[#8EEA5A]/8 blur-3xl" />

            <div className="relative rounded-[30px] border border-white/10 bg-white/5 p-3 shadow-2xl shadow-black/35 backdrop-blur-xl">
              <div className="rounded-3xl bg-[#F4F7EC] p-4 text-slate-950">
                <div className="grid gap-4 lg:grid-cols-[1fr_0.72fr]">
                  <div className="rounded-[20px] bg-white p-5 shadow-sm">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-700">
                          Active Concept
                        </p>
                        <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight">
                          FarmFresh Rescue
                        </h3>
                      </div>
                      <span className="rounded-full bg-[#DDFAC2] px-3 py-1 text-xs font-bold text-emerald-900">
                        92%
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      Vegetable rescue and delivery network helping farmers
                      reduce waste and reach nearby buyers.
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-3">
                      {[
                        ["86", "Feasibility"],
                        ["82", "Market"],
                        ["78", "Readiness"],
                        ["88", "Impact"],
                      ].map(([score, label]) => (
                        <div
                          key={label}
                          className="rounded-2xl bg-[#07120D] p-4 text-white"
                        >
                          <p className="font-display text-2xl font-semibold text-[#A7F36F]">
                            {score}
                          </p>
                          <p className="mt-1 text-xs text-white/45">{label}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-[20px] bg-[#07120D] p-5 text-white">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">
                        Investor Signal
                      </p>

                      <div className="mt-4 space-y-3">
                        {[
                          ["Budget", "NPR 80K"],
                          ["Risk", "Medium"],
                          ["Category", "Agriculture"],
                        ].map(([label, value]) => (
                          <div
                            key={label}
                            className="flex items-center justify-between rounded-2xl bg-white/6 px-4 py-3"
                          >
                            <span className="text-xs text-white/45">
                              {label}
                            </span>
                            <span className="text-sm font-semibold">
                              {value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-[20px] bg-[#A7F36F] p-5 text-black">
                      <p className="text-sm font-semibold">
                        Suggested question
                      </p>
                      <p className="mt-2 text-sm leading-6">
                        How will the NPR 80,000 investment be used first?
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 rounded-[20px] border border-slate-200 bg-white p-4 md:grid-cols-4">
                  {pipeline.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.label}
                        className="rounded-2xl bg-slate-50 p-3"
                      >
                        <Icon size={17} className="text-emerald-600" />
                        <p className="mt-2 text-sm font-semibold">
                          {item.label}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          {item.value}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.section>
        </div>
      </section>

      <section
        id="pipeline"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="text-sm font-bold text-emerald-700">
              Operating System
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Founder-to-investor pipeline.
            </h2>
          </div>
          <p className="text-base leading-8 text-slate-600">
            Nexora connects validation, scoring, marketplace discovery, and deal
            conversations into one demo-ready product flow.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-4">
          {pipeline.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                whileHover={{ y: -7 }}
                className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#07120D] text-[#A7F36F]">
                  <Icon size={21} />
                </div>
                <p className="mt-7 text-sm font-semibold text-slate-400">
                  0{index + 1}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold">
                  {item.label}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.value}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section id="features" className="bg-[#07120D] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold text-[#A7F36F]">
              Platform Features
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Feels like a real product, not a hackathon mockup.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-[30px] border border-white/10 bg-white/5 p-6"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#A7F36F] text-black">
                    <Icon size={21} />
                  </div>
                  <h3 className="mt-7 font-display text-xl font-semibold">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/52">
                    {feature.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="users"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[38px] bg-white p-8 shadow-sm ring-1 ring-slate-200 sm:p-10">
            <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-3xl bg-lime-100 text-lime-800">
              <Sparkles size={24} />
            </div>
            <p className="text-sm font-bold text-emerald-700">For Founders</p>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight">
              Validate before asking for money.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Convert a rough business idea into a pitch, risk report, budget
              breakdown, and seven-day execution plan.
            </p>
            <Link
              to="/register"
              className="mt-8 inline-flex rounded-full bg-[#07120D] px-5 py-3 text-sm font-semibold text-white"
            >
              Start as founder
            </Link>
          </div>

          <div className="rounded-[38px] bg-[#E4F7C8] p-8 sm:p-10">
            <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-3xl bg-black text-[#A7F36F]">
              <CircleDollarSign size={24} />
            </div>
            <p className="text-sm font-bold text-emerald-900">For Investors</p>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight">
              Discover startups with context.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              Review readiness scores, risk levels, funding requirements,
              founder summaries, and matched investment logic.
            </p>
            <Link
              to="/register"
              className="mt-8 inline-flex rounded-full bg-black px-5 py-3 text-sm font-semibold text-white"
            >
              Join as investor
            </Link>
          </div>
        </div>
      </section>

      <section id="demo" className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[42px] bg-[#07120D] text-white">
          <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-[0.9fr_1.1fr] lg:p-14">
            <div>
              <p className="text-sm font-bold text-[#A7F36F]">Demo Story</p>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                Show judges a complete journey in 3 minutes.
              </h2>
              <p className="mt-5 text-base leading-8 text-white/55">
                Founder analyzes FarmFresh Rescue, publishes it, investor finds
                it, opens details, starts chat, and updates deal status.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["Founder", "Submits vegetable waste problem"],
                ["Analyzer", "Generates scores and pitch"],
                ["Investor", "Reviews match and risk"],
                ["Deal Chat", "Conversation starts with use-of-funds question"],
              ].map(([title, text]) => (
                <div
                  key={title}
                  className="rounded-[28px] border border-white/10 bg-white/5 p-5"
                >
                  <CheckCircle2 className="text-[#A7F36F]" size={22} />
                  <h3 className="mt-5 font-display text-xl font-semibold">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-white/50">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr] lg:px-8">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#07120D] text-[#A7F36F]">
                <Flame size={20} />
              </div>
              <div>
                <p className="font-display text-xl font-semibold">Nexora</p>
                <p className="text-xs text-slate-500">Built by Team BugZero</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-500">
              Startup discovery, concept validation, investor matching, and deal
              conversations for early-stage entrepreneurs.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-950">Product</h4>
            <div className="mt-4 grid gap-3 text-sm text-slate-500">
              <a href="#pipeline">Pipeline</a>
              <a href="#features">Features</a>
              <a href="#users">User paths</a>
              <a href="#demo">Demo story</a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-950">Platform</h4>
            <div className="mt-4 grid gap-3 text-sm text-slate-500">
              <span>Concept Analyzer</span>
              <span>Marketplace</span>
              <span>Investor Chat</span>
              <span>Watchlist</span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-950">MVP Scope</h4>
            <div className="mt-4 grid gap-3 text-sm text-slate-500">
              <span>No real investment processing</span>
              <span>No legal contracts</span>
              <span>No funding guarantees</span>
              <span>SDG 8 aligned</span>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 px-4 py-5 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Nexora. All rights reserved.
        </div>
      </footer>
    </main>
  );
}

export default Landing;
