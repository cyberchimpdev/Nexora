import api from "./api";

export async function getConversations() {
  const { data } = await api.get("/conversations/");
  return data;
}

export async function getConversation(id) {
  const { data } = await api.get(`/conversations/${id}/`);
  return data;
}

export async function startConversation(payload) {
  const { data } = await api.post("/conversations/start/", payload);
  return data;
}

export async function sendMessage(conversationId, body) {
  const { data } = await api.post(
    `/conversations/${conversationId}/messages/`,
    {
      body,
    },
  );
  return data;
}

export async function updateConversationStatus(conversationId, status) {
  const { data } = await api.patch(`/conversations/${conversationId}/status/`, {
    status,
  });
  return data;
}

export async function markConversationRead(conversationId) {
  const { data } = await api.patch(`/conversations/${conversationId}/read/`);
  return data;
}
