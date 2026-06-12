import { useCallback, useEffect, useMemo, useState } from "react";
import { MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/common/Sidebar";
import ChatWindow from "../components/chat/ChatWindow";
import ConversationList from "../components/chat/ConversationList";
import useAuth from "../hooks/useAuth";
import {
  getConversation,
  getConversations,
  markConversationRead,
  sendMessage,
  updateConversationStatus,
} from "../services/chatService";

function normalizeConversation(conversation, userRole) {
  const participantName =
    userRole === "investor"
      ? conversation.entrepreneur_name
      : conversation.investor_name;

  return {
    ...conversation,
    startup_id: conversation.startup,
    startup_name: conversation.startup_name,
    participant_name: participantName || "Nexora User",
    participant_role: userRole === "investor" ? "Founder" : "Investor",
    last_message: conversation.last_message || "No messages yet.",
    updated_at: new Date(conversation.updated_at).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
    messages:
      conversation.messages?.map((message) => ({
        id: message.id,
        sender: message.sender_role,
        body: message.body,
        created_at: new Date(message.created_at).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        is_read: message.is_read,
      })) || [],
  };
}

function buildProfilePreview(conversation, focus, currentRole) {
  const isInvestor = focus === "investor";
  const name = isInvestor
    ? conversation.investor_name
    : conversation.entrepreneur_name;
  const roleLabel = isInvestor ? "Investor profile" : "Founder profile";
  const relation = isInvestor
    ? currentRole === "investor"
      ? "Your investor identity"
      : "Deal investor"
    : currentRole === "investor"
      ? "Deal founder"
      : "Your founder identity";

  return {
    focus,
    roleLabel,
    name: name || "Nexora User",
    userId: isInvestor ? conversation.investor : conversation.entrepreneur,
    relation,
    startup_name: conversation.startup_name,
    startup_category: conversation.startup_category || "Startup",
    status: conversation.status,
  };
}

function MessagesPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const currentRole = user?.role || "investor";

  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [activeConversation, setActiveConversation] = useState(null);
  const [search, setSearch] = useState("");
  const [loadingList, setLoadingList] = useState(true);
  const [loadingThread, setLoadingThread] = useState(false);
  const [profilePreview, setProfilePreview] = useState(null);
  const [error, setError] = useState("");

  const loadConversations = useCallback(async () => {
    try {
      const data = await getConversations();
      const normalized = data.map((item) =>
        normalizeConversation(item, currentRole),
      );

      setConversations(normalized);

      if (!activeConversationId && normalized.length > 0) {
        setActiveConversationId(normalized[0].id);
      }
    } catch {
      setError("Failed to load conversations.");
    } finally {
      setLoadingList(false);
    }
  }, [activeConversationId, currentRole]);

  const loadActiveConversation = useCallback(
    async (conversationId) => {
      if (!conversationId) return;

      setLoadingThread(true);

      try {
        const data = await getConversation(conversationId);
        const normalized = normalizeConversation(data, currentRole);

        setActiveConversation(normalized);
        await markConversationRead(conversationId);

        setConversations((current) =>
          current.map((item) =>
            item.id === conversationId ? { ...item, unread_count: 0 } : item,
          ),
        );
      } catch {
        setError("Failed to load conversation.");
      } finally {
        setLoadingThread(false);
      }
    },
    [currentRole],
  );

  useEffect(() => {
    const fetchConversations = async () => {
      await loadConversations();
    };

    void fetchConversations();
  }, [loadConversations]);

  useEffect(() => {
    const fetchConversation = async () => {
      await loadActiveConversation(activeConversationId);
    };

    void fetchConversation();
  }, [activeConversationId, loadActiveConversation]);

  useEffect(() => {
    setProfilePreview(null);
  }, [activeConversationId]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      void loadConversations();

      if (activeConversationId) {
        void loadActiveConversation(activeConversationId);
      }
    }, 5000);

    return () => clearInterval(intervalId);
  }, [
    activeConversationId,
    currentRole,
    loadActiveConversation,
    loadConversations,
  ]);

  const filteredConversations = useMemo(() => {
    return conversations.filter((conversation) => {
      const query = search.toLowerCase();

      return (
        conversation.startup_name?.toLowerCase().includes(query) ||
        conversation.participant_name?.toLowerCase().includes(query) ||
        conversation.last_message?.toLowerCase().includes(query)
      );
    });
  }, [conversations, search]);

  const handleSendMessage = async (conversationId, body) => {
    try {
      const message = await sendMessage(conversationId, body);

      const normalizedMessage = {
        id: message.id,
        sender: currentRole,
        body: message.body,
        created_at: "Now",
        is_read: false,
      };

      setActiveConversation((current) => ({
        ...current,
        messages: [...current.messages, normalizedMessage],
        last_message: body,
      }));

      setConversations((current) =>
        current.map((conversation) =>
          conversation.id === conversationId
            ? {
                ...conversation,
                last_message: body,
                updated_at: "Now",
              }
            : conversation,
        ),
      );
    } catch {
      setError("Failed to send message.");
    }
  };

  const handleShowProfile = (
    conversation,
    focus = currentRole === "investor" ? "entrepreneur" : "investor",
  ) => {
    setProfilePreview(buildProfilePreview(conversation, focus, currentRole));
  };

  const handleOpenCounterpartProfile = (conversation) => {
    const counterpartId =
      currentRole === "investor"
        ? conversation.entrepreneur
        : conversation.investor;

    if (!counterpartId) {
      handleShowProfile(conversation);
      return;
    }

    navigate(`/profile/${counterpartId}`);
  };

  const handleCloseProfile = () => {
    setProfilePreview(null);
  };

  const handleOpenFullProfile = () => {
    if (!profilePreview?.userId) return;

    navigate(`/profile/${profilePreview.userId}`);
  };

  const handleStatusChange = async (conversationId, status) => {
    try {
      await updateConversationStatus(conversationId, status);

      setActiveConversation((current) => ({ ...current, status }));

      setConversations((current) =>
        current.map((conversation) =>
          conversation.id === conversationId
            ? { ...conversation, status }
            : conversation,
        ),
      );
    } catch {
      setError("Failed to update deal status.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 lg:pl-64">
      <Sidebar />

      {error ? (
        <div className="fixed right-5 top-5 z-50 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600 shadow-md">
          {error}
        </div>
      ) : null}

      <main className="h-screen">
        <div className="grid h-full min-h-0 grid-cols-1 overflow-hidden lg:grid-cols-[320px_1fr]">
          {loadingList ? (
            <aside className="border-r border-slate-200 bg-white p-4">
              <div className="h-10 w-40 animate-pulse rounded bg-slate-200" />
              <div className="mt-6 space-y-3">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="h-20 animate-pulse rounded-[26px] border border-slate-200 bg-slate-50"
                  />
                ))}
              </div>
            </aside>
          ) : (
            <ConversationList
              conversations={filteredConversations}
              activeConversationId={activeConversationId}
              onSelectConversation={setActiveConversationId}
              onShowProfile={handleShowProfile}
              search={search}
              onSearchChange={setSearch}
            />
          )}

          {loadingThread ? (
            <section className="flex h-full items-center justify-center bg-slate-50 p-6">
              <div className="rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm font-medium text-slate-500 shadow-sm">
                Loading conversation...
              </div>
            </section>
          ) : activeConversation ? (
            <div className="flex h-full min-h-0 flex-col overflow-hidden">
              {profilePreview ? (
                <div className="border-b border-slate-200 bg-white px-4 py-4">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
                        Profile showcase
                      </p>
                      <h3 className="mt-1 text-lg font-semibold text-slate-950">
                        {profilePreview.roleLabel}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        {profilePreview.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {profilePreview.relation}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleShowProfile(activeConversation, "entrepreneur")
                        }
                        className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                          profilePreview.focus === "entrepreneur"
                            ? "border-[#A7F36F] bg-[#F0FFE3] text-slate-950"
                            : "border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        Founder
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleShowProfile(activeConversation, "investor")
                        }
                        className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                          profilePreview.focus === "investor"
                            ? "border-[#A7F36F] bg-[#F0FFE3] text-slate-950"
                            : "border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        Investor
                      </button>
                      <button
                        type="button"
                        onClick={handleCloseProfile}
                        className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
                      >
                        Close
                      </button>
                      <button
                        type="button"
                        onClick={handleOpenFullProfile}
                        className="rounded-full border border-[#A7F36F] bg-[#F0FFE3] px-3 py-1 text-xs font-semibold text-slate-950 transition hover:shadow-sm"
                      >
                        Open profile
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-700">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                        Project
                      </p>
                      <p className="mt-2 font-semibold text-slate-950">
                        {profilePreview.startup_name}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {profilePreview.startup_category}
                      </p>
                    </div>

                    <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-700">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                        Current view
                      </p>
                      <p className="mt-2 font-semibold text-slate-950">
                        {profilePreview.roleLabel}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {profilePreview.name}
                      </p>
                    </div>

                    <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-700">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                        Deal status
                      </p>
                      <p className="mt-2 font-semibold capitalize text-slate-950">
                        {profilePreview.status?.replace("_", " ")}
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}

              <ChatWindow
                conversation={activeConversation}
                currentRole={currentRole}
                onSendMessage={handleSendMessage}
                onStatusChange={handleStatusChange}
                onShowProfile={handleShowProfile}
                onOpenProfile={handleOpenCounterpartProfile}
              />
            </div>
          ) : (
            <section className="flex h-full items-center justify-center bg-slate-50 p-6">
              <div className="max-w-md rounded-4xl border border-slate-200 bg-white p-8 text-center shadow-sm soft-shadow">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#07120D] text-[#A7F36F]">
                  <MessageCircle size={28} />
                </div>

                <h2 className="mt-5 font-display text-3xl font-semibold">
                  No conversation selected
                </h2>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  Start a conversation from the investor startup detail page, or
                  select an existing thread.
                </p>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}

export default MessagesPage;
