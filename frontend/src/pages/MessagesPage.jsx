import { useCallback, useEffect, useMemo, useState } from "react";
import { MessageCircle } from "lucide-react";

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
    updated_at: conversation.updated_at
      ? new Date(conversation.updated_at).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      : "",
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

function MessagesPage() {
  const { user } = useAuth();
  const currentRole = user?.role || "investor";

  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [activeConversation, setActiveConversation] = useState(null);
  const [search, setSearch] = useState("");
  const [loadingList, setLoadingList] = useState(true);
  const [loadingThread, setLoadingThread] = useState(false);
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
      setError("");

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
    void loadConversations();
  }, [loadConversations]);

  useEffect(() => {
    void loadActiveConversation(activeConversationId);
  }, [activeConversationId, loadActiveConversation]);

  const filteredConversations = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return conversations;

    return conversations.filter((conversation) => {
      return (
        conversation.startup_name?.toLowerCase().includes(query) ||
        conversation.participant_name?.toLowerCase().includes(query) ||
        conversation.last_message?.toLowerCase().includes(query)
      );
    });
  }, [conversations, search]);

  const handleSendMessage = async (conversationId, body) => {
    const cleanBody = body.trim();
    if (!cleanBody) return;

    try {
      const message = await sendMessage(conversationId, cleanBody);

      const normalizedMessage = {
        id: message?.id || crypto.randomUUID(),
        sender: message?.sender_role || message?.sender || currentRole,
        body: message?.body || message?.message || cleanBody,
        created_at: message?.created_at
          ? new Date(message.created_at).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })
          : "Now",
        is_read: message?.is_read || false,
      };

      setActiveConversation((current) => ({
        ...current,
        messages: [...(current?.messages || []), normalizedMessage],
        last_message: normalizedMessage.body,
      }));

      setConversations((current) =>
        current.map((conversation) =>
          conversation.id === conversationId
            ? {
                ...conversation,
                last_message: normalizedMessage.body,
                updated_at: "Now",
              }
            : conversation,
        ),
      );

      setError("");
    } catch (err) {
      console.error("Send message failed:", err);

      // Message may already be saved by backend but response handling failed.
      // Refetch thread before showing error.
      try {
        await loadActiveConversation(conversationId);
        await loadConversations();
        setError("");
      } catch {
        setError("Failed to send message.");
      }
    }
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
    <div className="min-h-screen bg-[var(--surface)] text-[var(--text-primary)] lg:pl-64">
      <Sidebar />

      {error && (
        <div className="fixed right-5 top-5 z-50 rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm font-bold text-rose-500 shadow-md backdrop-blur-xl">
          {error}
        </div>
      )}

      <main className="h-screen p-3 sm:p-4">
        <div className="grid h-full min-h-0 overflow-hidden rounded-[2rem] border border-[var(--border-soft)] bg-[var(--panel)] shadow-sm lg:grid-cols-[340px_1fr]">
          {loadingList ? (
            <aside className="border-r border-[var(--border-soft)] bg-[var(--panel)] p-4">
              <div className="h-10 w-40 animate-pulse rounded-2xl bg-[var(--panel-soft)]" />
              <div className="mt-6 space-y-3">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="h-20 animate-pulse rounded-[1.5rem] border border-[var(--border-soft)] bg-[var(--panel-soft)]"
                  />
                ))}
              </div>
            </aside>
          ) : (
            <ConversationList
              conversations={filteredConversations}
              activeConversationId={activeConversationId}
              onSelectConversation={setActiveConversationId}
              search={search}
              onSearchChange={setSearch}
            />
          )}

          {loadingThread ? (
            <section className="flex h-full items-center justify-center bg-[var(--surface)] p-6">
              <div className="rounded-2xl border border-[var(--border-soft)] bg-[var(--panel)] px-6 py-4 text-sm font-bold text-[var(--text-secondary)] shadow-sm">
                Loading conversation...
              </div>
            </section>
          ) : activeConversation ? (
            <div className="flex h-full min-h-0 flex-col overflow-hidden">
              <ChatWindow
                conversation={activeConversation}
                currentRole={currentRole}
                onSendMessage={handleSendMessage}
                onStatusChange={handleStatusChange}
              />
            </div>
          ) : (
            <section className="flex h-full items-center justify-center bg-[var(--surface)] p-6">
              <div className="max-w-md rounded-[2.5rem] border border-[var(--border-soft)] bg-[var(--panel)] p-8 text-center shadow-sm">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-[#A7F36F] text-black">
                  <MessageCircle size={28} />
                </div>

                <h2 className="mt-5 font-display text-3xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
                  No conversation selected
                </h2>

                <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                  Select an existing thread or start a conversation from a
                  startup detail page.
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
