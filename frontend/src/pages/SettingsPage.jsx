import {
  Bell,
  Lock,
  LogOut,
  Moon,
  Save,
  Shield,
  Sun,
  UserCog,
} from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import AppLayout from "../components/common/AppLayout";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import useAuth from "../hooks/useAuth";

const defaultSettings = {
  email_notifications: true,
  investor_messages: true,
  startup_updates: true,
  marketing_updates: false,
  dark_mode: false,
  public_profile: true,
};

function SettingsPage() {
  const { logout } = useAuth();

  const [settings, setSettings] = useState(defaultSettings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("nexora_settings");
      if (stored) {
        setSettings((current) => ({
          ...current,
          ...JSON.parse(stored),
        }));
      }
    } catch {
      setSettings(defaultSettings);
    }
  }, []);

  const updateSetting = (key) => {
    setSettings((current) => ({
      ...current,
      [key]: !current[key],
    }));
    setSaved(false);
  };

  const handleSave = () => {
    localStorage.setItem("nexora_settings", JSON.stringify(settings));
    setSaved(true);
  };

  return (
    <AppLayout
      title="Settings"
      description="Manage notifications, privacy, appearance, and account controls."
    >
      <motion.section
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative overflow-hidden rounded-[2.5rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm sm:p-8"
      >
        <div className="pointer-events-none absolute right-[-7rem] top-[-7rem] h-72 w-72 rounded-full bg-[#A7F36F]/20 blur-[110px]" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Badge variant="success">Account Controls</Badge>

            <h1 className="mt-5 max-w-4xl font-display text-4xl font-black leading-tight tracking-[-0.06em] text-[var(--text-primary)] sm:text-5xl">
              Personalize your workspace.
            </h1>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--text-secondary)]">
              Control communication, visibility, appearance preferences, and
              session actions from one clean place.
            </p>
          </div>

          <div className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-5">
            <Shield size={24} className="text-emerald-500" />
            <h2 className="mt-5 font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
              Privacy First
            </h2>
            <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
              Startup reports and deal conversations remain visible only to
              authorized users.
            </p>
          </div>
        </div>
      </motion.section>

      {saved && (
        <div className="mt-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm font-bold text-emerald-500">
          Settings saved successfully.
        </div>
      )}

      <div className="mt-6 space-y-6">
        <SettingsSection
          icon={Bell}
          title="Notifications"
          description="Manage communication preferences."
        >
          <div className="space-y-3">
            <ToggleCard
              title="Email Notifications"
              description="Receive important account and workspace updates."
              enabled={settings.email_notifications}
              onToggle={() => updateSetting("email_notifications")}
            />

            <ToggleCard
              title="Investor Messages"
              description="Notify when a founder or investor sends a message."
              enabled={settings.investor_messages}
              onToggle={() => updateSetting("investor_messages")}
            />

            <ToggleCard
              title="Startup Updates"
              description="Notify when startup status or marketplace activity changes."
              enabled={settings.startup_updates}
              onToggle={() => updateSetting("startup_updates")}
            />

            <ToggleCard
              title="Marketing Updates"
              description="Receive product announcements and Nexora updates."
              enabled={settings.marketing_updates}
              onToggle={() => updateSetting("marketing_updates")}
            />
          </div>
        </SettingsSection>

        <SettingsSection
          icon={settings.dark_mode ? Moon : Sun}
          title="Appearance"
          description="Control visual preferences for your workspace."
        >
          <ToggleCard
            title="Dark Mode"
            description="Save dark mode preference locally. Theme wiring can use this flag."
            enabled={settings.dark_mode}
            onToggle={() => updateSetting("dark_mode")}
          />
        </SettingsSection>

        <SettingsSection
          icon={Lock}
          title="Privacy"
          description="Manage profile visibility and public identity."
        >
          <ToggleCard
            title="Public Profile"
            description="Allow other Nexora users to view your public profile."
            enabled={settings.public_profile}
            onToggle={() => updateSetting("public_profile")}
          />
        </SettingsSection>

        <SettingsSection
          icon={UserCog}
          title="Save Preferences"
          description="Persist settings to local storage."
        >
          <Button
            type="button"
            onClick={handleSave}
            className="bg-[#A7F36F] text-black hover:bg-white"
          >
            <Save size={17} />
            Save Settings
          </Button>
        </SettingsSection>

        <SettingsSection
          icon={LogOut}
          title="Account Actions"
          description="End your current Nexora session."
          danger
        >
          <Button variant="danger" onClick={logout}>
            <LogOut size={17} />
            Logout
          </Button>
        </SettingsSection>
      </div>
    </AppLayout>
  );
}

function SettingsSection({
  icon: Icon,
  title,
  description,
  children,
  danger = false,
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={`rounded-[2rem] border bg-[var(--panel)] p-6 shadow-sm ${
        danger ? "border-rose-500/25" : "border-[var(--border-soft)]"
      }`}
    >
      <div className="mb-5 flex items-center gap-3">
        <div
          className={`grid h-11 w-11 place-items-center rounded-2xl ${
            danger ? "bg-rose-500/10 text-rose-500" : "bg-[#A7F36F] text-black"
          }`}
        >
          <Icon size={21} />
        </div>

        <div>
          <h2
            className={`font-display text-2xl font-black tracking-[-0.05em] ${
              danger ? "text-rose-500" : "text-[var(--text-primary)]"
            }`}
          >
            {title}
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">{description}</p>
        </div>
      </div>

      {children}
    </motion.section>
  );
}

function ToggleCard({ title, description, enabled, onToggle }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-4">
      <div>
        <h3 className="text-sm font-black text-[var(--text-primary)]">
          {title}
        </h3>
        <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">
          {description}
        </p>
      </div>

      <button
        type="button"
        onClick={onToggle}
        aria-pressed={enabled}
        className={`relative h-7 w-12 shrink-0 rounded-full transition ${
          enabled ? "bg-[#A7F36F]" : "bg-slate-400/40"
        }`}
      >
        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-sm transition ${
            enabled ? "right-1" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

export default SettingsPage;
