import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Handshake,
  MessageCircle,
  Rocket,
  Sparkles,
  Target,
  Users,
  Zap,
} from "lucide-react";

const navItems = [
  { label: "Platform", href: "#platform" },
  { label: "Workflow", href: "#workflow" },
  { label: "Investors", href: "#investors" },
  { label: "Impact", href: "#impact" },
];

const features = [
  {
    title: "AI Validation",
    text: "Validate feasibility, demand, readiness, and market risk.",
    icon: Target,
  },
  {
    title: "Investor Reports",
    text: "Generate budgets, revenue logic, pitch scripts, and action plans.",
    icon: BarChart3,
  },
  {
    title: "Smart Discovery",
    text: "Publish concepts and connect with interested investors.",
    icon: Handshake,
  },
];

const workflow = [
  "Describe idea",
  "Generate report",
  "Review risks",
  "Publish concept",
  "Connect investor",
];

const investorSignals = [
  "Feasibility score",
  "Risk level",
  "Funding range",
  "Location fit",
  "Founder readiness",
  "SDG 8 impact",
];

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.65, delay, ease: "easeOut" },
  };
}

function HomePage() {
  const [mouse, setMouse] = useState({ x: 50, y: 20 });
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const scrollToHero = (event) => {
    event.preventDefault();
    document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleMouseMove = (event) => {
    setMouse({
      x: (event.clientX / window.innerWidth) * 100,
      y: (event.clientY / window.innerHeight) * 100,
    });
  };

  return (
    <main
      onMouseMove={handleMouseMove}
      className="min-h-screen overflow-hidden bg-[#050806] text-white"
    >
      <div className="pointer-events-none fixed inset-0">
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.82, 0.45] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-56 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-[#A7F36F]/20 blur-[145px]"
        />

        <motion.div
          animate={{ x: [0, 48, 0], y: [0, -30, 0] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[-12rem] top-1/3 h-[30rem] w-[30rem] rounded-full bg-emerald-500/10 blur-[135px]"
        />

        <div
          className="absolute inset-0 opacity-60"
          style={{
            background: `radial-gradient(circle at ${mouse.x}% ${mouse.y}%, rgba(167,243,111,0.12), transparent 25%)`,
          }}
        />

        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(5,8,6,0.02),#050806_88%)]" />
      </div>

      <nav className="fixed left-1/2 top-5 z-50 w-[min(1060px,calc(100%-32px))] -translate-x-1/2">
        <motion.div
          initial={{ opacity: 0, y: -22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="rounded-[1.6rem] border border-white/10 bg-white/[0.045] p-1.5 shadow-2xl shadow-black/30 backdrop-blur-2xl"
        >
          <div className="flex items-center justify-between rounded-[1.25rem] border border-white/10 bg-[#07120D]/90 px-4 py-2.5">
            <a
              href="#hero"
              onClick={scrollToHero}
              className="group flex items-center gap-2.5"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#A7F36F] text-black transition group-hover:rotate-12 group-hover:scale-105">
                <Sparkles size={17} />
              </span>

              <div className="leading-none">
                <span className="block font-display text-lg font-semibold tracking-tight">
                  Nexora
                </span>
                <span className="hidden text-[10px] font-semibold uppercase tracking-[0.22em] text-white/35 sm:block">
                  Startup Intelligence
                </span>
              </div>
            </a>

            <div className="hidden items-center rounded-full border border-white/10 bg-white/[0.04] p-1 md:flex">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="rounded-full px-4 py-2 text-sm font-semibold text-white/52 transition hover:bg-white/[0.08] hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="hidden rounded-full px-4 py-2 text-sm font-semibold text-white/60 transition hover:bg-white/[0.06] hover:text-white sm:block"
              >
                Login
              </Link>

              <button
                onClick={() => navigate("/register")}
                className="group inline-flex items-center gap-2 rounded-full bg-[#A7F36F] px-5 py-2.5 text-sm font-bold text-black transition hover:-translate-y-0.5 hover:bg-white"
              >
                Get Started
                <ArrowRight
                  size={15}
                  className="transition group-hover:translate-x-0.5"
                />
              </button>
            </div>
          </div>
        </motion.div>
      </nav>

      <section
        id="hero"
        className="relative z-10 flex min-h-[92vh] items-center px-5 pb-16 pt-28"
      >
        <div className="mx-auto flex max-w-6xl items-center gap-12 lg:flex-cols-[1fr_0.78fr]">
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#A7F36F]/25 bg-[#A7F36F]/10 px-4 py-2 text-sm font-semibold text-[#D6FFB8]"
            >
              <Zap size={15} />
              AI-powered startup validation
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 34 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08 }}
              className="max-w-4xl font-display text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-7xl lg:text-[5.25rem]"
            >
              Build startup ideas{" "}
              <span className="bg-gradient-to-r from-[#A7F36F] via-white to-emerald-300 bg-clip-text text-transparent">
                investors trust.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18 }}
              className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/58 sm:text-base lg:mx-0"
            >
              Nexora transforms rough business ideas into investor-ready startup
              reports with feasibility scores, budget plans, risk analysis, SDG
              impact, and founder-investor messaging.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28 }}
              className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
            >
              <button
                onClick={() => navigate("/register")}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#A7F36F] px-6 py-3 text-sm font-bold text-black transition hover:-translate-y-1 hover:bg-white"
              >
                Analyze Startup
                <ArrowRight
                  size={17}
                  className="transition group-hover:translate-x-1"
                />
              </button>

              <Link
                to="/login"
                className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-white/10"
              >
                Founder Login
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="platform" className="relative z-10 px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <motion.div
            {...fadeUp()}
            className="mx-auto mb-10 max-w-2xl text-center"
          >
            <p className="font-semibold text-[#A7F36F]">Startup Intelligence</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Everything needed to move from idea to evidence.
            </h2>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-3">
            {features.map(({ title, text, icon: Icon }, index) => (
              <motion.div
                key={title}
                {...fadeUp(index * 0.08)}
                whileHover={{ y: -8, scale: 1.015 }}
                className="section-card p-6"
              >
                <Icon className="text-[#A7F36F]" size={26} />
                <h3 className="mt-7 font-display text-2xl font-semibold">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/50">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="workflow" className="relative z-10 px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <motion.div
            {...fadeUp()}
            className="mx-auto mb-10 max-w-2xl text-center"
          >
            <p className="font-semibold text-[#A7F36F]">Workflow</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
              From idea to investor conversation.
            </h2>
          </motion.div>

          <div className="grid gap-3 md:grid-cols-5">
            {workflow.map((step, index) => (
              <motion.div
                key={step}
                {...fadeUp(index * 0.06)}
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-white/10 bg-white/[0.045] p-4 text-center"
              >
                <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-[#A7F36F] text-sm font-bold text-black">
                  {index + 1}
                </span>
                <p className="mt-4 text-sm font-semibold text-white/75">
                  {step}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="investors" className="relative z-10 px-5 py-16">
        <div className="mx-auto grid max-w-6xl gap-6 rounded-[2.25rem] border border-white/10 bg-white/[0.045] p-6 md:p-9 lg:grid-cols-[0.9fr_1fr] lg:items-center">
          <motion.div {...fadeUp()}>
            <p className="font-semibold text-[#A7F36F]">For Investors</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Discover startups with clearer signals.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/55">
              Review AI reports, risk level, funding needs, category, location,
              and founder readiness before starting a conversation.
            </p>
          </motion.div>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              "Feasibility score",
              "Risk level",
              "Funding range",
              "Founder readiness",
              "Location fit",
              "SDG alignment",
            ].map((signal, index) => (
              <motion.div
                key={signal}
                {...fadeUp(index * 0.05)}
                whileHover={{ x: 4 }}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/25 p-4"
              >
                <CheckCircle2 className="text-[#A7F36F]" size={17} />
                <span className="text-sm text-white/58">{signal}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="impact" className="relative z-10 px-5 py-16">
        <motion.div {...fadeUp()}>
          <div className="mx-auto max-w-6xl rounded-[2.25rem] bg-[#A7F36F] p-7 text-center text-black md:p-12">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-black text-[#A7F36F]">
              <Rocket size={26} />
            </div>

            <h2 className="mx-auto max-w-3xl font-display text-3xl font-semibold tracking-[-0.05em] sm:text-5xl">
              Ready to build your next startup?
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-black/65">
              Analyze your idea, understand risks, publish your concept, and
              connect with investors faster.
            </p>

            <Link
              to="/register"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-black px-7 py-3 text-sm font-bold text-[#A7F36F] transition hover:-translate-y-1 hover:bg-white hover:text-black"
            >
              Get Started
              <ArrowRight size={17} />
            </Link>
          </div>
        </motion.div>
      </section>

      <footer className="relative z-10 border-t border-white/10 px-5 py-10">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_1fr]">
          <div>
            <a
              href="#hero"
              onClick={scrollToHero}
              className="flex items-center gap-2"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#A7F36F] text-black">
                <Sparkles size={17} />
              </span>
              <span className="font-display text-lg font-semibold">Nexora</span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-7 text-white/42">
              AI-powered startup validation and investor discovery platform.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 text-sm md:grid-cols-3">
            {[
              ["Platform", ["Analyzer", "Reports", "Marketplace"]],
              ["Users", ["Founders", "Investors", "Mentors"]],
              ["Project", ["Team BugZero", "SDG 8", "Hackathon MVP"]],
            ].map(([title, links]) => (
              <div key={title}>
                <p className="font-semibold text-white">{title}</p>
                <div className="mt-4 space-y-3 text-white/42">
                  {links.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-6xl flex-col justify-between gap-3 border-t border-white/10 pt-6 text-sm text-white/35 md:flex-row">
          <p>© {new Date().getFullYear()} Nexora. Team BugZero.</p>
          <p>Where ideas meet investors.</p>
        </div>
      </footer>
    </main>
  );
}

export default HomePage;
