import { Save, User, UserRound, WalletCards } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import AppLayout from "../components/common/AppLayout";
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
          setPublicProfile({
            role: data?.role,
            ...(data?.profile || {}),
          });
        } else {
          const data =
            user?.role === "investor"
              ? await getInvestorProfile()
              : await getEntrepreneurProfile();

          setForm((current) => ({ ...current, ...data }));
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

  const displayName = isPublicView
    ? publicProfile?.full_name || publicProfile?.user?.full_name || "Nexora User"
    : user?.full_name || "Nexora User";
  const displayEmail = isPublicView
    ? publicProfile?.email || publicProfile?.user?.email || ""
    : user?.email || "";
  const displayRole = isPublicView
    ? publicProfile?.user?.role || publicProfile?.role || "user"
    : user?.role || "user";

  return (
    <AppLayout
      title={isPublicView ? "Public Profile" : "Profile"}
      description={
        isPublicView
          ? "View a founder or investor profile."
          : "Manage your public founder or investor identity."
      }
    >
      <section className="relative overflow-hidden rounded-[34px] bg-[#07120D] p-6 text-white shadow-xl shadow-slate-900/10 sm:p-8 soft-shadow">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#A7F36F]/15 blur-[90px]" />

        <div className="relative z-10 grid gap-8 xl:grid-cols-[1fr_0.42fr] xl:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#A7F36F]/20 bg-[#A7F36F]/10 px-4 py-2 text-sm font-semibold text-[#D6FFB8]">
              <UserRound size={16} />
              {isPublicView
                ? "Profile Showcase"
                : user?.role === "investor"
                  ? "Investor Profile"
                  : "Founder Profile"}
            </div>

            <h2 className="mt-5 max-w-4xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              {isPublicView
                ? "Clean profile view for quick review."
                : "Keep your public profile clear and credible."}
            </h2>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/58">
              {isPublicView
                ? "A simple summary helps founders and investors understand who they are before starting a conversation."
                : "Your profile helps users understand who you are before reviewing startups, publishing concepts, or opening deal conversations."}
            </p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/6 p-5 backdrop-blur soft-shadow">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/35">
              Account
            </p>
            <p className="mt-3 font-display text-2xl font-semibold text-[#A7F36F]">
              {displayName}
            </p>
            <p className="mt-2 text-sm text-white/50">{displayEmail}</p>
            <p className="mt-3 text-xs uppercase tracking-[0.2em] text-white/35">
              {displayRole}
            </p>
          </div>
        </div>
      </section>

      {loading ? (
        <div className="mt-6 h-96 animate-pulse rounded-[34px] border border-slate-200 bg-white" />
      ) : isPublicView ? (
        <section className="mt-6 grid gap-6 xl:grid-cols-[0.72fr_1fr]">
          <aside className="card p-6 soft-shadow">
            <div className="flex h-20 w-20 items-center justify-center rounded-[28px] bg-[#07120D] text-[#A7F36F]">
              {publicProfile?.organization_name || publicProfile?.investor_type ? (
                <WalletCards size={34} />
              ) : (
                <User size={34} />
              )}
            </div>

            <h2 className="mt-6 font-display text-3xl font-semibold">
              {displayName}
            </h2>

            <p className="mt-2 text-sm text-slate-500">{displayEmail}</p>

            <div className="mt-6 grid gap-3">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Role
                </p>
                <p className="mt-2 text-sm font-bold capitalize">
                  {displayRole}
                </p>
              </div>
            </div>

            <Button
              type="button"
              onClick={() => navigate("/profile")}
              className="mt-6 bg-[#07120D] hover:bg-black"
            >
              Back to my profile
            </Button>
          </aside>

          <div className="soft-card p-6 sm:p-7">
            <div className="grid gap-5">
              <div>
                <h2 className="font-display text-2xl font-semibold">
                  Profile Details
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  View the public profile for this user.
                </p>
              </div>

              {(publicProfile?.organization_name || publicProfile?.investor_type) ? (
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Organization
                    </p>
                    <p className="mt-2 text-sm font-semibold text-slate-900">
                      {publicProfile.organization_name || "-"}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Investor Type
                    </p>
                    <p className="mt-2 text-sm font-semibold text-slate-900">
                      {publicProfile.investor_type || "-"}
                    </p>
                  </div>
                </div>
              ) : null}

              {(publicProfile?.founder_type || publicProfile?.bio) ? (
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Founder Type
                    </p>
                    <p className="mt-2 text-sm font-semibold text-slate-900">
                      {publicProfile.founder_type || "-"}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Location
                    </p>
                    <p className="mt-2 text-sm font-semibold text-slate-900">
                      {publicProfile.location || "-"}
                    </p>
                  </div>
                </div>
              ) : null}

              {publicProfile?.short_bio ? (
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Bio
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    {publicProfile.short_bio}
                  </p>
                </div>
              ) : null}

              {publicProfile?.bio ? (
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Founder Bio
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    {publicProfile.bio}
                  </p>
                </div>
              ) : null}

              {publicProfile?.skills ? (
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Skills
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    {publicProfile.skills}
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : (
        <section className="mt-6 grid gap-6 xl:grid-cols-[0.72fr_1fr]">
          <aside className="card p-6 soft-shadow">
            <div className="flex h-20 w-20 items-center justify-center rounded-[28px] bg-[#07120D] text-[#A7F36F]">
              {user?.role === "investor" ? <WalletCards size={34} /> : <User size={34} />}
            </div>

            <h2 className="mt-6 font-display text-3xl font-semibold">
              {user?.full_name || "Nexora User"}
            </h2>

            <p className="mt-2 text-sm text-slate-500">{user?.email}</p>

            <div className="mt-6 grid gap-3">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Role
                </p>
                <p className="mt-2 text-sm font-bold capitalize">
                  {user?.role}
                </p>
              </div>

              <div className="rounded-2xl bg-[#F0FFE3] p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
                  Profile Type
                </p>
                <p className="mt-2 text-sm font-bold text-emerald-950">
                  {user?.role === "investor"
                    ? "Startup Reviewer"
                    : "Startup Founder"}
                </p>
              </div>
            </div>
          </aside>

          <form onSubmit={handleSubmit} className="soft-card p-6 sm:p-7">
            {saved ? (
              <div className="mb-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                Profile saved successfully.
              </div>
            ) : null}

            {error ? (
              <div className="mb-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">
                {error}
              </div>
            ) : null}

            {user?.role === "investor" ? (
              <div className="grid gap-5">
                <div>
                  <h2 className="font-display text-2xl font-semibold">
                    Investor Details
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Define your organization and investment identity.
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <Input
                    label="Organization Name"
                    value={form.organization_name || ""}
                    onChange={(event) => updateField("organization_name", event.target.value)}
                    placeholder="BugZero Ventures"
                  />

                  <Input
                    label="Investor Type"
                    value={form.investor_type || ""}
                    onChange={(event) => updateField("investor_type", event.target.value)}
                    placeholder="Angel Investor"
                  />

                  <Input
                    label="Location"
                    value={form.location || ""}
                    onChange={(event) => updateField("location", event.target.value)}
                    placeholder="Kathmandu, Nepal"
                  />
                </div>

                <Textarea
                  label="Short Bio"
                  value={form.short_bio || ""}
                  onChange={(event) => updateField("short_bio", event.target.value)}
                  placeholder="Describe your investment focus."
                />
              </div>
            ) : (
              <div className="grid gap-5">
                <div>
                  <h2 className="font-display text-2xl font-semibold">
                    Founder Details
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Help investors understand your background and execution strengths.
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <Input
                    label="Location"
                    value={form.location || ""}
                    onChange={(event) => updateField("location", event.target.value)}
                    placeholder="Kathmandu, Nepal"
                  />

                  <Input
                    label="Founder Type"
                    value={form.founder_type || ""}
                    onChange={(event) => updateField("founder_type", event.target.value)}
                    placeholder="Student Founder"
                  />
                </div>

                <Textarea
                  label="Founder Bio"
                  value={form.bio || ""}
                  onChange={(event) => updateField("bio", event.target.value)}
                  placeholder="Describe your founder background."
                />

                <Textarea
                  label="Skills"
                  value={form.skills || ""}
                  onChange={(event) => updateField("skills", event.target.value)}
                  placeholder="Social media, logistics, sales, networking"
                />
              </div>
            )}

            <Button type="submit" disabled={saving} className="mt-6 bg-[#07120D] hover:bg-black">
              <Save size={17} />
              {saving ? "Saving..." : "Save Profile"}
            </Button>
          </form>
        </section>
      )}
    </AppLayout>
  );
}

export default ProfilePage;
