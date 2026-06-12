import api from "./api";

function getErrorMessage(error, fallback) {
  const data = error?.response?.data;

  if (typeof data === "string") return data;

  return (
    data?.detail || data?.error || data?.message || error?.message || fallback
  );
}

export async function getConversations() {
  try {
    const { data } = await api.get("/conversations/");
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Failed to load conversations."));
  }
}

export async function getConversation(conversationId) {
  if (!conversationId) {
    throw new Error("Conversation ID is required.");
  }

  try {
    const { data } = await api.get(`/conversations/${conversationId}/`);
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Failed to load conversation."));
  }
}

export async function startConversation(payload) {
  if (!payload?.startup) {
    throw new Error("Startup ID is required.");
  }

  const requestBody = {
    startup: payload.startup,
    message: String(payload.message || "").trim(),
  };

  try {
    const { data } = await api.post("/conversations/start/", requestBody);
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Failed to start conversation."));
  }
}

export async function sendMessage(conversationId, message) {
  if (!conversationId) {
    throw new Error("Conversation ID is required.");
  }

  const cleanMessage = String(message || "").trim();

  if (!cleanMessage) {
    throw new Error("Message cannot be empty.");
  }

  try {
    const { data } = await api.post(
      `/conversations/${conversationId}/messages/`,
      {
        body: cleanMessage,
      },
    );

    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Failed to send message."));
  }
}

export async function updateConversationStatus(conversationId, status) {
  if (!conversationId) {
    throw new Error("Conversation ID is required.");
  }

  if (!status) {
    throw new Error("Status is required.");
  }

  try {
    const { data } = await api.patch(
      `/conversations/${conversationId}/status/`,
      {
        status,
      },
    );

    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Failed to update status."));
  }
}

export async function markConversationRead(conversationId) {
  if (!conversationId) {
    throw new Error("Conversation ID is required.");
  }

  try {
    const { data } = await api.patch(`/conversations/${conversationId}/read/`);
    return data;
  } catch (error) {
    throw new Error(
      getErrorMessage(error, "Failed to mark conversation read."),
    );
  }
}
