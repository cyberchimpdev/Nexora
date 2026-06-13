import {
  ArrowLeft,
  Mail,
  MapPin,
  MessageCircle,
  Save,
  ShieldCheck,
  User,
  UserRound,
  WalletCards,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";

import AppLayout from "../components/common/AppLayout";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Textarea from "../components/common/Textarea";
import useAuth from "../hooks/useAuth";
import {
  getEntrepreneurProfile,
  getInvestorProfile,
  getPublicProfile,
  updateEntrepreneurProfile,
  updateInvestorProfile,
} from "../services/profileService";

function normalizeProfile(data) {
  if (!data) return null;

  return {
    ...data,
    ...(data.profile || {}),
    user: data.user || null,
    role: data.role || data.user?.role || data.profile?.role || "user",
    full_name:
      data.full_name ||
      data.user?.full_name ||
      data.profile?.full_name ||
      "Nexora User",
    email: data.email || data.user?.email || data.profile?.email || "",
  };
}

function InfoBox({ label, value, icon: Icon }) {
  return (
    <div className="rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-5">
      <div className="flex items-center gap-2">
        {Icon && <Icon size={15} className="text-emerald-500" />}
        <p className="text-xs font-black uppercase tracking-wide text-[var(--text-secondary)]">
          {label}
        </p>
      </div>

      <p className="mt-2 text-sm font-bold leading-7 text-[var(--text-primary)]">
        {value || "Not provided"}
      </p>
    </div>
  );
}

function ProfileAvatar({ role }) {
  const isInvestor = role === "investor";

  return (
    <div className="grid h-16 w-16 shrink-0 place-items-center rounded-3xl bg-[#A7F36F] text-black">
      {isInvestor ? <WalletCards size={28} /> : <User size={28} />}
    </div>
  );
}

function ProfilePage() {
  const { user } = useAuth();
  const { userId } = useParams();
  const navigate = useNavigate();

  const isPublicView = useMemo(() => {
    if (!userId || !user?.id) return false;
    return String(userId) !== String(user.id);
  }, [user?.id, userId]);

  const [form, setForm] = useState({
    location: "",
    bio: "",
    skills: "",
    founder_type: "",
    organization_name: "",
    investor_type: "",
    short_bio: "",
  });

  const [publicProfile, setPublicProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProfile() {
      setLoading(true);
      setError("");
      setSaved(false);

      try {
        if (isPublicView) {
          const data = await getPublicProfile(userId);
          setPublicProfile(normalizeProfile(data));
        } else {
          const data =
            user?.role === "investor"
              ? await getInvestorProfile()
              : await getEntrepreneurProfile();

          setForm((current) => ({
            ...current,
            ...data,
          }));
        }
      } catch {
        setError("Failed to load profile.");
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, [isPublicView, user?.role, user?.id, userId]);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setSaved(false);
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isPublicView) return;

    setSaving(true);
    setError("");

    try {
      if (user?.role === "investor") {
        await updateInvestorProfile({
          organization_name: form.organization_name,
          investor_type: form.investor_type,
          location: form.location,
          short_bio: form.short_bio,
        });
      } else {
        await updateEntrepreneurProfile({
          bio: form.bio,
          location: form.location,
          skills: form.skills,
          founder_type: form.founder_type,
        });
      }

      setSaved(true);
    } catch {
      setError("Failed to save profile.");
    } finally {
      setSaving(false);
    }
  };

  const profile = isPublicView
    ? publicProfile
    : {
        ...form,
        role: user?.role,
        full_name: user?.full_name,
        email: user?.email,
      };

  const displayName = profile?.full_name || "Nexora User";
  const displayEmail = profile?.email || "";
  const displayRole = profile?.role || "user";
  const isInvestor = displayRole === "investor";

  return (
    <AppLayout
      title={isPublicView ? "Public Profile" : "Profile"}
      description={
        isPublicView
          ? "Review founder or investor identity before continuing the conversation."
          : "Manage your public Nexora identity."
      }
    >
      {isPublicView && (
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-2 text-sm font-black text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
        >
          <ArrowLeft size={16} />
          Back
        </button>
      )}

      <motion.section
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative overflow-hidden rounded-[2.5rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm sm:p-8"
      >
        <div className="pointer-events-none absolute right-[-7rem] top-[-7rem] h-72 w-72 rounded-full bg-[#A7F36F]/20 blur-[110px]" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Badge variant="success">
              {isPublicView
                ? "Profile Showcase"
                : isInvestor
                  ? "Investor Profile"
                  : "Founder Profile"}
            </Badge>

            <h1 className="mt-5 max-w-4xl font-display text-4xl font-black leading-tight tracking-[-0.06em] text-[var(--text-primary)] sm:text-5xl">
              {isPublicView
                ? "Profile overview."
                : "Keep your profile credible."}
            </h1>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--text-secondary)]">
              {isPublicView
                ? "Use this profile to understand the person behind the conversation."
                : "Your profile helps founders and investors understand your background before conversations begin."}
            </p>
          </div>

          <div className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel-soft)] p-5">
            <div className="flex items-center gap-4">
              <ProfileAvatar role={displayRole} />

              <div className="min-w-0">
                <p className="truncate font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
                  {displayName}
                </p>

                <p className="mt-1 truncate text-sm text-[var(--text-secondary)]">
                  {displayEmail}
                </p>

                <p className="mt-3 text-xs font-black uppercase tracking-[0.2em] text-emerald-500">
                  {displayRole}
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {error && (
        <div className="mt-6 rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm font-bold text-rose-500">
          {error}
        </div>
      )}

      {loading ? (
        <div className="mt-6 h-96 animate-pulse rounded-[2.5rem] border border-[var(--border-soft)] bg-[var(--panel)]" />
      ) : isPublicView ? (
        <section className="mt-6 space-y-6">
          <section className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <ProfileAvatar role={displayRole} />

                <div>
                  <h2 className="font-display text-3xl font-black tracking-[-0.06em] text-[var(--text-primary)]">
                    {displayName}
                  </h2>

                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {isInvestor ? "Investor" : "Founder"} on Nexora
                  </p>
                </div>
              </div>

              <Link to="/messages">
                <Button className="bg-[#A7F36F] text-black hover:bg-white">
                  <MessageCircle size={17} />
                  Back to Messages
                </Button>
              </Link>
            </div>

            <div className="mt-6 grid gap-3 md:grid-cols-3">
              <InfoBox label="Role" value={displayRole} icon={ShieldCheck} />
              <InfoBox label="Email" value={displayEmail} icon={Mail} />
              <InfoBox
                label="Location"
                value={profile?.location}
                icon={MapPin}
              />
            </div>
          </section>

          <section className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm">
            <h2 className="font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
              Profile Details
            </h2>

            <div className="mt-5 space-y-4">
              {isInvestor ? (
                <>
                  <div className="grid gap-4 md:grid-cols-2">
                    <InfoBox
                      label="Organization"
                      value={profile?.organization_name}
                    />
                    <InfoBox
                      label="Investor Type"
                      value={profile?.investor_type}
                    />
                  </div>

                  <InfoBox
                    label="Investment Focus"
                    value={profile?.short_bio}
                  />
                </>
              ) : (
                <>
                  <InfoBox label="Founder Type" value={profile?.founder_type} />
                  <InfoBox label="Founder Bio" value={profile?.bio} />
                  <InfoBox label="Skills" value={profile?.skills} />
                </>
              )}
            </div>
          </section>
        </section>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {saved && (
            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm font-bold text-emerald-500">
              Profile saved successfully.
            </div>
          )}

          <section className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#A7F36F] text-black">
                {isInvestor ? (
                  <WalletCards size={21} />
                ) : (
                  <UserRound size={21} />
                )}
              </div>

              <div>
                <h2 className="font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
                  Account Identity
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">
                  Basic account information.
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <InfoBox label="Name" value={user?.full_name} />
              <InfoBox label="Email" value={user?.email} />
              <InfoBox label="Role" value={user?.role} />
              <InfoBox
                label="Profile Type"
                value={isInvestor ? "Startup Reviewer" : "Startup Founder"}
              />
            </div>
          </section>

          {isInvestor ? (
            <section className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm">
              <h2 className="font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
                Investor Details
              </h2>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <Input
                  label="Organization Name"
                  value={form.organization_name || ""}
                  onChange={(event) =>
                    updateField("organization_name", event.target.value)
                  }
                  placeholder="BugZero Ventures"
                />

                <Input
                  label="Investor Type"
                  value={form.investor_type || ""}
                  onChange={(event) =>
                    updateField("investor_type", event.target.value)
                  }
                  placeholder="Angel Investor"
                />

                <Input
                  label="Location"
                  value={form.location || ""}
                  onChange={(event) =>
                    updateField("location", event.target.value)
                  }
                  placeholder="Kathmandu, Nepal"
                />
              </div>

              <div className="mt-4">
                <Textarea
                  label="Short Bio"
                  value={form.short_bio || ""}
                  onChange={(event) =>
                    updateField("short_bio", event.target.value)
                  }
                  placeholder="Describe your investment focus."
                />
              </div>
            </section>
          ) : (
            <section className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] p-6 shadow-sm">
              <h2 className="font-display text-2xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
                Founder Details
              </h2>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <Input
                  label="Location"
                  value={form.location || ""}
                  onChange={(event) =>
                    updateField("location", event.target.value)
                  }
                  placeholder="Kathmandu, Nepal"
                />

                <Input
                  label="Founder Type"
                  value={form.founder_type || ""}
                  onChange={(event) =>
                    updateField("founder_type", event.target.value)
                  }
                  placeholder="Student Founder"
                />
              </div>

              <div className="mt-4 grid gap-4">
                <Textarea
                  label="Founder Bio"
                  value={form.bio || ""}
                  onChange={(event) => updateField("bio", event.target.value)}
                  placeholder="Describe your founder background."
                />

                <Textarea
                  label="Skills"
                  value={form.skills || ""}
                  onChange={(event) =>
                    updateField("skills", event.target.value)
                  }
                  placeholder="Social media, logistics, sales, networking"
                />
              </div>
            </section>
          )}

          <Button
            type="submit"
            disabled={saving}
            className="bg-[#A7F36F] text-black hover:bg-white"
          >
            <Save size={17} />
            {saving ? "Saving..." : "Save Profile"}
          </Button>
        </form>
      )}
    </AppLayout>
  );
}

export default ProfilePage;
