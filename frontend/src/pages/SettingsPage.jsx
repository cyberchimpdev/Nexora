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
import { useState } from "react";

import AppLayout from "../components/common/AppLayout";
import Button from "../components/common/Button";
import useAuth from "../hooks/useAuth";

function SettingsPage() {
  const { logout } = useAuth();

  const [settings, setSettings] = useState({
    email_notifications: true,
    investor_messages: true,
    startup_updates: true,
    marketing_updates: false,
    dark_mode: false,
    public_profile: true,
  });

  const [saved, setSaved] = useState(false);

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
      description="Manage notifications, privacy, preferences, and account controls."
    >
      <section className="relative overflow-hidden rounded-[34px] bg-[#07120D] p-6 text-white shadow-xl shadow-slate-900/10 sm:p-8">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#A7F36F]/15 blur-[90px]" />

        <div className="relative z-10 grid gap-8 xl:grid-cols-[1fr_0.42fr] xl:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#A7F36F]/20 bg-[#A7F36F]/10 px-4 py-2 text-sm font-semibold text-[#D6FFB8]">
              <UserCog size={16} />
              Account Controls
            </div>

            <h2 className="mt-5 max-w-4xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Personalize your Nexora workspace.
            </h2>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/58">
              Control notifications, privacy settings, appearance, and account
              preferences from a single location.
            </p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/6 p-5 backdrop-blur">
            <Shield size={24} className="text-[#A7F36F]" />
            <h3 className="mt-5 font-display text-2xl font-semibold">
              Privacy First
            </h3>
            <p className="mt-3 text-sm leading-7 text-white/55">
              Your startup conversations and reports remain visible only to
              authorized participants.
            </p>
          </div>
        </div>
      </section>

      {saved ? (
        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
          Settings saved successfully.
        </div>
      ) : null}

      <section className="mt-6 grid gap-6 xl:grid-cols-2">
        {/* Notifications */}
        <div className="card p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-2xl bg-[#07120D] p-3 text-[#A7F36F]">
              <Bell size={22} />
            </div>

            <div>
              <h2 className="font-display text-2xl font-semibold">
                Notifications
              </h2>
              <p className="text-sm text-slate-500">
                Manage communication preferences.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <ToggleCard
              title="Email Notifications"
              description="Receive updates through email."
              enabled={settings.email_notifications}
              onToggle={() => updateSetting("email_notifications")}
            />

            <ToggleCard
              title="Investor Messages"
              description="Receive notifications for new messages."
              enabled={settings.investor_messages}
              onToggle={() => updateSetting("investor_messages")}
            />

            <ToggleCard
              title="Startup Updates"
              description="Notify when startup status changes."
              enabled={settings.startup_updates}
              onToggle={() => updateSetting("startup_updates")}
            />

            <ToggleCard
              title="Marketing Updates"
              description="Receive product announcements."
              enabled={settings.marketing_updates}
              onToggle={() => updateSetting("marketing_updates")}
            />
          </div>
        </div>

        {/* Appearance */}
        <div className="card p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-700">
              {settings.dark_mode ? <Moon size={22} /> : <Sun size={22} />}
            </div>

            <div>
              <h2 className="font-display text-2xl font-semibold">
                Appearance
              </h2>
              <p className="text-sm text-slate-500">
                Personalize visual preferences.
              </p>
            </div>
          </div>

          <ToggleCard
            title="Dark Mode"
            description="Enable dark appearance (UI integration later)."
            enabled={settings.dark_mode}
            onToggle={() => updateSetting("dark_mode")}
          />
        </div>

        {/* Privacy */}
        <div className="card p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-700">
              <Lock size={22} />
            </div>

            <div>
              <h2 className="font-display text-2xl font-semibold">Privacy</h2>
              <p className="text-sm text-slate-500">
                Manage profile visibility.
              </p>
            </div>
          </div>

          <ToggleCard
            title="Public Profile"
            description="Allow others to view your public profile."
            enabled={settings.public_profile}
            onToggle={() => updateSetting("public_profile")}
          />
        </div>

        {/* Danger Zone */}
        <div className="card border-rose-200 p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-2xl bg-rose-50 p-3 text-rose-700">
              <LogOut size={22} />
            </div>

            <div>
              <h2 className="font-display text-2xl font-semibold text-rose-700">
                Account Actions
              </h2>
              <p className="text-sm text-slate-500">
                Logout and account-related actions.
              </p>
            </div>
          </div>

          <Button variant="danger" onClick={logout}>
            <LogOut size={17} />
            Logout
          </Button>
        </div>
      </section>

      <div className="mt-6">
        <Button onClick={handleSave} className="bg-[#07120D] hover:bg-black">
          <Save size={17} />
          Save Settings
        </Button>
      </div>
    </AppLayout>
  );
}

function ToggleCard({ title, description, enabled, onToggle }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-[22px] border border-slate-200 bg-slate-50 p-4">
      <div>
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
      </div>

      <button
        type="button"
        onClick={onToggle}
        className={`relative h-7 w-12 rounded-full transition ${
          enabled ? "bg-emerald-600" : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${
            enabled ? "right-1" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

export default SettingsPage;
