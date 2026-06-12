import { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  Globe,
  Handshake,
  Menu,
  Rocket,
  Shield,
  Target,
  X,
  Zap,
} from "lucide-react";

import logo from "../assets/logo.png";

const navItems = [
  { label: "Platform", href: "#platform" },
  { label: "Workflow", href: "#workflow" },
  { label: "Investors", href: "#investors" },
  { label: "Launch", href: "#launch" },
];

const features = [
  {
    title: "Idea Validation",
    text: "Analyze feasibility, demand, budget, risk, and founder readiness from one raw business concept.",
    icon: Target,
    stat: "5",
    statLabel: "startup signals",
  },
  {
    title: "Investor Report",
    text: "Generate a clean business summary with funding range, revenue logic, risks, and next actions.",
    icon: BarChart3,
    stat: "1",
    statLabel: "structured report",
  },
  {
    title: "Smart Matching",
    text: "Publish validated concepts so investors can discover founders by category, budget, risk, and location.",
    icon: Handshake,
    stat: "2",
    statLabel: "user roles",
  },
];

const workflow = [
  { step: "Describe", sub: "Founder enters the startup idea" },
  { step: "Validate", sub: "AI scores business readiness" },
  { step: "Improve", sub: "Founder reviews risks and gaps" },
  { step: "Publish", sub: "Concept enters marketplace" },
  { step: "Connect", sub: "Investor starts a conversation" },
];

const signals = [
  "Feasibility score",
  "Risk level",
  "Funding range",
  "Founder readiness",
  "Category fit",
  "SDG 8 impact",
];

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-70px" },
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
  };
}

function LogoMark() {
  return (
    <div className="logo-icon">
      <img src={logo} alt="Nexora" />
    </div>
  );
}

function HomePage() {
  const [mouse, setMouse] = useState({ x: 50, y: 20 });
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  useEffect(() => {
    window.scrollTo(0, 0);

    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => (event) => {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleMouseMove = (event) => {
    setMouse({
      x: (event.clientX / window.innerWidth) * 100,
      y: (event.clientY / window.innerHeight) * 100,
    });
  };

  return (
    <main onMouseMove={handleMouseMove} className="nexora-root">
      <style>{`
        .nexora-root {
          min-height: 100vh;
          overflow-x: hidden;
          background: var(--surface);
          color: var(--text-primary);
          font-family: var(--font-body);
        }

        .font-display {
          font-family: var(--font-display);
        }

        .ambient {
          pointer-events: none;
          position: fixed;
          inset: 0;
          z-index: 0;
        }

        .ambient-orb1 {
          position: absolute;
          top: -220px;
          left: 50%;
          width: 720px;
          height: 720px;
          transform: translateX(-50%);
          border-radius: 999px;
          background: radial-gradient(circle, rgba(167, 243, 111, 0.22), transparent 70%);
          filter: blur(72px);
        }

        .ambient-orb2 {
          position: absolute;
          right: -220px;
          top: 32%;
          width: 520px;
          height: 520px;
          border-radius: 999px;
          background: radial-gradient(circle, rgba(16, 185, 129, 0.12), transparent 70%);
          filter: blur(90px);
        }

        .ambient-cursor {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at var(--mx) var(--my), rgba(167, 243, 111, 0.12), transparent 28%);
        }

        .grid-overlay {
          position: absolute;
          inset: 0;
          opacity: 0.12;
          background-image:
            linear-gradient(rgba(148, 163, 184, 0.18) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148, 163, 184, 0.18) 1px, transparent 1px);
          background-size: 72px 72px;
          mask-image: radial-gradient(circle at center, black 28%, transparent 78%);
        }

        .nav-wrap {
          position: fixed;
          top: 16px;
          left: 50%;
          z-index: 100;
          width: min(1120px, calc(100% - 28px));
          transform: translateX(-50%);
        }

        .nav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          padding: 10px 14px;
          border: 1px solid var(--border-soft);
          border-radius: 999px;
          background: color-mix(in srgb, var(--surface) 82%, transparent);
          backdrop-filter: blur(24px);
          transition: 0.3s ease;
        }

        .nav-inner.scrolled {
          box-shadow: var(--shadow-soft);
          background: color-mix(in srgb, var(--surface) 94%, transparent);
        }

        .logo-wrap {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--text-primary);
          text-decoration: none;
        }

        .logo-icon {
          width: 42px;
          height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          border-radius: 14px;
          background: var(--panel);
          border: 1px solid var(--border-soft);
          transition: 0.25s ease;
        }

        .logo-icon img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          padding: 6px;
        }

        .logo-wrap:hover .logo-icon {
          transform: translateY(-2px) scale(1.04);
          box-shadow: 0 12px 28px rgba(167, 243, 111, 0.18);
        }

        .logo-name {
          display: block;
          font-family: var(--font-display);
          font-size: 18px;
          font-weight: 900;
          letter-spacing: -0.04em;
        }

        .logo-sub {
          display: block;
          margin-top: -2px;
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--text-secondary);
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 4px;
          border: 1px solid var(--border-soft);
          border-radius: 999px;
          background: color-mix(in srgb, var(--panel-soft) 62%, transparent);
        }

        .nav-link {
          padding: 8px 16px;
          border-radius: 999px;
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 13px;
          font-weight: 800;
          transition: 0.2s ease;
        }

        .nav-link:hover {
          color: var(--text-primary);
          background: var(--panel);
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .btn-ghost {
          padding: 9px 16px;
          border-radius: 999px;
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 13px;
          font-weight: 900;
          transition: 0.2s ease;
        }

        .btn-ghost:hover {
          color: var(--text-primary);
          background: var(--panel-soft);
        }

        .btn-primary,
        .btn-primary-lg {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border: 0;
          border-radius: 999px;
          background: #A7F36F;
          color: #050806;
          font-weight: 900;
          cursor: pointer;
          text-decoration: none;
          transition: 0.25s ease;
        }

        .btn-primary {
          padding: 10px 18px;
          font-size: 13px;
        }

        .btn-primary-lg {
          padding: 15px 28px;
          font-size: 15px;
        }

        .btn-primary:hover,
        .btn-primary-lg:hover {
          transform: translateY(-2px);
          background: #ffffff;
          box-shadow: 0 18px 42px rgba(167, 243, 111, 0.26);
        }

        .btn-secondary-lg {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 15px 28px;
          border: 1px solid var(--border-soft);
          border-radius: 999px;
          background: var(--panel);
          color: var(--text-primary);
          text-decoration: none;
          font-size: 15px;
          font-weight: 900;
          transition: 0.25s ease;
        }

        .btn-secondary-lg:hover {
          transform: translateY(-2px);
          background: var(--panel-soft);
        }

        .hamburger {
          display: none;
          width: 40px;
          height: 40px;
          place-items: center;
          border: 1px solid var(--border-soft);
          border-radius: 999px;
          background: var(--panel);
          color: var(--text-primary);
          cursor: pointer;
        }

        .mobile-menu {
          position: fixed;
          inset: 0;
          z-index: 99;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          background: color-mix(in srgb, var(--surface) 96%, transparent);
          backdrop-filter: blur(24px);
        }

        .mobile-close {
          position: absolute;
          top: 24px;
          right: 24px;
          width: 44px;
          height: 44px;
          display: grid;
          place-items: center;
          border: 1px solid var(--border-soft);
          border-radius: 999px;
          background: var(--panel);
          color: var(--text-primary);
        }

        .mobile-link {
          color: var(--text-primary);
          text-decoration: none;
          font-family: var(--font-display);
          font-size: 34px;
          font-weight: 900;
          letter-spacing: -0.05em;
        }

        .hero-section {
          position: relative;
          z-index: 10;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 128px 24px 84px;
          text-align: center;
        }

        .hero-content {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 26px;
          padding: 8px 16px;
          border: 1px solid rgba(16, 185, 129, 0.24);
          border-radius: 999px;
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
          font-size: 12px;
          font-weight: 900;
        }

        .hero-title {
          max-width: 980px;
          font-family: var(--font-display);
          font-size: clamp(46px, 8vw, 96px);
          font-weight: 900;
          line-height: 0.92;
          letter-spacing: -0.075em;
        }

        .hero-title em {
          font-style: normal;
          color: #A7F36F;
        }

        .hero-sub {
          max-width: 660px;
          margin-top: 24px;
          color: var(--text-secondary);
          font-size: 16px;
          line-height: 1.8;
        }

        .hero-cta {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 36px;
        }

        .hero-trust {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 18px;
          margin-top: 54px;
        }

        .trust-item {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--text-secondary);
          font-size: 13px;
          font-weight: 800;
        }

        .trust-item svg {
          color: #10b981;
        }

        .scroll-hint {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          margin-top: 58px;
          color: var(--text-secondary);
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 0.18em;
          text-transform: uppercase;
        }

        .section {
          position: relative;
          z-index: 10;
          padding: 92px 24px;
        }

        .container {
          width: min(1120px, 100%);
          margin: 0 auto;
        }

        .section-eyebrow {
          margin-bottom: 14px;
          color: #10b981;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }

        .section-title {
          max-width: 680px;
          font-family: var(--font-display);
          font-size: clamp(32px, 5vw, 56px);
          font-weight: 900;
          line-height: 1.02;
          letter-spacing: -0.06em;
        }

        .section-title.center,
        .section-sub.center {
          text-align: center;
          margin-inline: auto;
        }

        .section-sub {
          max-width: 560px;
          margin-top: 16px;
          color: var(--text-secondary);
          font-size: 15px;
          line-height: 1.8;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin-top: 52px;
        }

        .feature-card {
          position: relative;
          overflow: hidden;
          padding: 30px;
          border: 1px solid var(--border-soft);
          border-radius: 28px;
          background: color-mix(in srgb, var(--panel) 82%, transparent);
          transition: 0.3s ease;
        }

        .feature-card:hover {
          transform: translateY(-6px);
          border-color: rgba(16, 185, 129, 0.26);
          box-shadow: var(--shadow-soft);
        }

        .feature-icon {
          width: 50px;
          height: 50px;
          display: grid;
          place-items: center;
          border-radius: 18px;
          background: rgba(16, 185, 129, 0.12);
          color: #10b981;
        }

        .feature-stat {
          margin-top: 26px;
          color: #A7F36F;
          font-family: var(--font-display);
          font-size: 42px;
          font-weight: 900;
          line-height: 1;
          letter-spacing: -0.06em;
        }

        .feature-stat-label {
          margin-top: 4px;
          color: var(--text-secondary);
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }

        .feature-title {
          margin-top: 24px;
          font-family: var(--font-display);
          font-size: 22px;
          font-weight: 900;
          letter-spacing: -0.04em;
        }

        .feature-text {
          margin-top: 10px;
          color: var(--text-secondary);
          font-size: 14px;
          line-height: 1.75;
        }

        .workflow-track {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 12px;
          margin-top: 52px;
        }

        .workflow-step {
          padding: 22px 14px;
          border: 1px solid var(--border-soft);
          border-radius: 24px;
          background: color-mix(in srgb, var(--panel) 74%, transparent);
          text-align: center;
          transition: 0.25s ease;
        }

        .workflow-step:hover {
          transform: translateY(-5px);
          background: var(--panel);
        }

        .workflow-num {
          width: 44px;
          height: 44px;
          display: grid;
          place-items: center;
          margin: 0 auto 14px;
          border-radius: 999px;
          background: #A7F36F;
          color: #050806;
          font-family: var(--font-display);
          font-weight: 900;
        }

        .workflow-name {
          font-family: var(--font-display);
          font-size: 16px;
          font-weight: 900;
        }

        .workflow-sub {
          margin-top: 6px;
          color: var(--text-secondary);
          font-size: 12px;
          line-height: 1.55;
        }

        .investor-panel {
          overflow: hidden;
          border: 1px solid var(--border-soft);
          border-radius: 36px;
          background: color-mix(in srgb, var(--panel) 76%, transparent);
        }

        .investor-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
        }

        .investor-left,
        .investor-right {
          padding: 48px;
        }

        .investor-left {
          border-right: 1px solid var(--border-soft);
        }

        .signal-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          margin-top: 28px;
        }

        .signal-card {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 14px 16px;
          border: 1px solid var(--border-soft);
          border-radius: 999px;
          background: var(--panel-soft);
        }

        .signal-dot {
          width: 8px;
          height: 8px;
          flex-shrink: 0;
          border-radius: 999px;
          background: #A7F36F;
        }

        .signal-text {
          color: var(--text-secondary);
          font-size: 13px;
          font-weight: 800;
        }

        .investor-visual {
          padding: 24px;
          border: 1px solid var(--border-soft);
          border-radius: 28px;
          background: var(--surface);
        }

        .score-ring-wrap {
          display: flex;
          justify-content: center;
          margin-bottom: 22px;
        }

        .score-ring {
          width: 130px;
          height: 130px;
          display: grid;
          place-items: center;
          border-radius: 999px;
          background: conic-gradient(#A7F36F 0% 84%, rgba(148,163,184,0.18) 84% 100%);
        }

        .score-ring-inner {
          width: 96px;
          height: 96px;
          display: grid;
          place-items: center;
          border-radius: 999px;
          background: var(--panel);
          text-align: center;
        }

        .score-num {
          color: #A7F36F;
          font-family: var(--font-display);
          font-size: 30px;
          font-weight: 900;
        }

        .score-sub {
          margin-top: -18px;
          color: var(--text-secondary);
          font-size: 10px;
          font-weight: 800;
        }

        .mock-row {
          display: grid;
          grid-template-columns: 120px 1fr 38px;
          align-items: center;
          gap: 12px;
          padding: 11px 0;
          border-bottom: 1px solid var(--border-soft);
        }

        .mock-row:last-child {
          border-bottom: 0;
        }

        .mock-label {
          color: var(--text-secondary);
          font-size: 12px;
          font-weight: 700;
        }

        .mock-bar-wrap {
          height: 5px;
          overflow: hidden;
          border-radius: 99px;
          background: rgba(148, 163, 184, 0.18);
        }

        .mock-bar {
          height: 100%;
          border-radius: inherit;
          background: #A7F36F;
        }

        .mock-pct {
          color: #10b981;
          font-size: 11px;
          font-weight: 900;
          text-align: right;
        }

        .cta-section {
          position: relative;
          z-index: 10;
          padding: 0 24px 96px;
        }

        .cta-card {
          position: relative;
          overflow: hidden;
          max-width: 1120px;
          margin: 0 auto;
          padding: 72px 48px;
          border-radius: 40px;
          background: #A7F36F;
          color: #050806;
          text-align: center;
        }

        .cta-title {
          max-width: 680px;
          margin: 0 auto;
          font-family: var(--font-display);
          font-size: clamp(34px, 5vw, 60px);
          font-weight: 900;
          line-height: 0.98;
          letter-spacing: -0.07em;
        }

        .cta-sub {
          max-width: 580px;
          margin: 18px auto 0;
          color: rgba(5, 8, 6, 0.66);
          font-size: 15px;
          font-weight: 700;
          line-height: 1.75;
        }

        .btn-dark {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 32px;
          padding: 15px 28px;
          border-radius: 999px;
          background: #050806;
          color: #A7F36F;
          text-decoration: none;
          font-size: 15px;
          font-weight: 900;
          transition: 0.25s ease;
        }

        .btn-dark:hover {
          transform: translateY(-2px);
          background: #ffffff;
          color: #050806;
        }

        .footer {
          position: relative;
          z-index: 10;
          padding: 48px 24px 32px;
          border-top: 1px solid var(--border-soft);
        }

        .footer-inner {
          max-width: 1120px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
        }

        .footer-text {
          color: var(--text-secondary);
          font-size: 13px;
          font-weight: 700;
        }

        @media (max-width: 960px) {
          .nav-links,
          .btn-ghost,
          .nav-actions .btn-primary {
            display: none;
          }

          .hamburger {
            display: grid;
          }

          .features-grid,
          .investor-grid {
            grid-template-columns: 1fr;
          }

          .investor-left {
            border-right: 0;
            border-bottom: 1px solid var(--border-soft);
          }

          .workflow-track {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 620px) {
          .hero-section {
            padding-inline: 18px;
          }

          .hero-title {
            font-size: clamp(42px, 15vw, 64px);
          }

          .hero-cta {
            width: 100%;
          }

          .btn-primary-lg,
          .btn-secondary-lg {
            width: 100%;
          }

          .features-grid,
          .workflow-track,
          .signal-grid {
            grid-template-columns: 1fr;
          }

          .investor-left,
          .investor-right {
            padding: 28px;
          }

          .mock-row {
            grid-template-columns: 1fr;
            gap: 8px;
          }

          .cta-card {
            padding: 52px 24px;
            border-radius: 30px;
          }

          .footer-inner {
            justify-content: center;
            text-align: center;
          }
        }
      `}</style>

      <div
        className="ambient"
        style={{ "--mx": `${mouse.x}%`, "--my": `${mouse.y}%` }}
      >
        <motion.div
          className="ambient-orb1"
          animate={{ scale: [1, 1.12, 1], opacity: [0.75, 1, 0.75] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="ambient-orb2"
          animate={{ x: [0, 38, 0], y: [0, -24, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="grid-overlay" />
        <div className="ambient-cursor" />
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button className="mobile-close" onClick={() => setMenuOpen(false)}>
              <X size={20} />
            </button>

            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="mobile-link"
                onClick={scrollTo(item.href.slice(1))}
              >
                {item.label}
              </a>
            ))}

            <button
              className="btn-primary-lg"
              style={{ marginTop: 22 }}
              onClick={() => {
                setMenuOpen(false);
                navigate("/register");
              }}
            >
              Get Started <ArrowRight size={17} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className="nav-wrap">
        <motion.div
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`nav-inner${scrolled ? " scrolled" : ""}`}
        >
          <a href="#hero" className="logo-wrap" onClick={scrollTo("hero")}>
            <LogoMark />
            <div>
              <span className="logo-name">Nexora</span>
              <span className="logo-sub">Where Ideas Meet Investors</span>
            </div>
          </a>

          <div className="nav-links">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <Link to="/login" className="btn-ghost">
              Login
            </Link>
            <button
              className="btn-primary"
              onClick={() => navigate("/register")}
            >
              Get Started <ArrowRight size={14} />
            </button>
            <button className="hamburger" onClick={() => setMenuOpen(true)}>
              <Menu size={20} />
            </button>
          </div>
        </motion.div>
      </nav>

      <section id="hero" className="hero-section" ref={heroRef}>
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="hero-content"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="hero-badge"
          >
            <Zap size={13} /> AI-powered validation for early founders
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08 }}
            className="hero-title"
          >
            Turn startup ideas into <em>investor-ready opportunities.</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="hero-sub"
          >
            Nexora helps entrepreneurs validate startup ideas, understand risks,
            estimate funding needs, publish concepts, and connect with
            investors.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
            className="hero-cta"
          >
            <button
              className="btn-primary-lg"
              onClick={() => navigate("/register")}
            >
              Validate Your Startup Idea <ArrowRight size={17} />
            </button>
            <Link to="/login" className="btn-secondary-lg">
              Founder login
            </Link>
          </motion.div>

          <div className="hero-trust">
            {[
              { icon: Shield, text: "Founder-first validation" },
              { icon: Globe, text: "SDG 8 aligned" },
              { icon: CheckCircle2, text: "Investor-ready reports" },
            ].map(({ icon: Icon, text }) => (
              <div className="trust-item" key={text}>
                <Icon size={15} /> {text}
              </div>
            ))}
          </div>

          <div className="scroll-hint">
            <span>Explore platform</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            >
              <ChevronDown size={16} />
            </motion.div>
          </div>
        </motion.div>
      </section>

      <section id="platform" className="section">
        <div className="container">
          <motion.div {...fadeUp()}>
            <div className="section-eyebrow">Platform</div>
            <h2 className="section-title center">
              Everything needed before the first investor conversation.
            </h2>
            <p className="section-sub center">
              Nexora is not just a chatbot. It is a structured startup
              validation platform for founders and investors.
            </p>
          </motion.div>

          <div className="features-grid">
            {features.map(
              ({ title, text, icon: Icon, stat, statLabel }, index) => (
                <motion.div
                  key={title}
                  {...fadeUp(index * 0.08)}
                  className="feature-card"
                >
                  <div className="feature-icon">
                    <Icon size={22} />
                  </div>
                  <div className="feature-stat">{stat}</div>
                  <div className="feature-stat-label">{statLabel}</div>
                  <div className="feature-title">{title}</div>
                  <div className="feature-text">{text}</div>
                </motion.div>
              ),
            )}
          </div>
        </div>
      </section>

      <section id="workflow" className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          <motion.div {...fadeUp()}>
            <div className="section-eyebrow">Workflow</div>
            <h2 className="section-title center">
              A clear path from idea to investor discovery.
            </h2>
          </motion.div>

          <div className="workflow-track">
            {workflow.map(({ step, sub }, index) => (
              <motion.div
                key={step}
                {...fadeUp(index * 0.06)}
                className="workflow-step"
              >
                <div className="workflow-num">{index + 1}</div>
                <div className="workflow-name">{step}</div>
                <div className="workflow-sub">{sub}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="investors" className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className="investor-panel">
            <div className="investor-grid">
              <motion.div {...fadeUp()} className="investor-left">
                <div className="section-eyebrow">Investors</div>
                <h2 className="section-title">
                  Discover concepts with real signals.
                </h2>
                <p className="section-sub">
                  Investors can evaluate early-stage ideas using AI-generated
                  feasibility, risk, funding, location, and founder-readiness
                  indicators.
                </p>

                <div className="signal-grid">
                  {signals.map((signal, index) => (
                    <motion.div
                      key={signal}
                      {...fadeUp(index * 0.04)}
                      className="signal-card"
                    >
                      <div className="signal-dot" />
                      <span className="signal-text">{signal}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div {...fadeUp(0.08)} className="investor-right">
                <div className="investor-visual">
                  <div className="score-ring-wrap">
                    <div className="score-ring">
                      <div className="score-ring-inner">
                        <div className="score-num">84</div>
                        <div className="score-sub">readiness</div>
                      </div>
                    </div>
                  </div>

                  {[
                    { label: "Feasibility", val: 84 },
                    { label: "Demand", val: 78 },
                    { label: "Risk control", val: 68 },
                    { label: "Investor fit", val: 82 },
                  ].map(({ label, val }) => (
                    <div className="mock-row" key={label}>
                      <div className="mock-label">{label}</div>
                      <div className="mock-bar-wrap">
                        <motion.div
                          className="mock-bar"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${val}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.1 }}
                        />
                      </div>
                      <div className="mock-pct">{val}%</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <div id="launch" className="cta-section">
        <motion.div {...fadeUp()}>
          <div className="cta-card">
            <Rocket size={32} style={{ marginBottom: 22 }} />
            <h2 className="cta-title">Validate before you pitch.</h2>
            <p className="cta-sub">
              Build a stronger founder story with feasibility scores, risk
              analysis, funding logic, and investor-ready concept reports.
            </p>
            <Link to="/register" className="btn-dark">
              Start Nexora <ArrowRight size={17} />
            </Link>
          </div>
        </motion.div>
      </div>

      <footer className="footer">
        <div className="footer-inner">
          <a href="#hero" className="logo-wrap" onClick={scrollTo("hero")}>
            <LogoMark />
            <span className="logo-name">Nexora</span>
          </a>

          <p className="footer-text">
            © {new Date().getFullYear()} Nexora · Team BugZero
          </p>

          <p className="footer-text">Where ideas meet investors.</p>
        </div>
      </footer>
    </main>
  );
}

export default HomePage;
