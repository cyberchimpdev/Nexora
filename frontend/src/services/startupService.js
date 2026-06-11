import api from "./api";

export async function createStartup(payload) {
  const { data } = await api.post("/startups/", payload);
  return data;
}

export async function getMyStartups() {
  const { data } = await api.get("/startups/my/");
  return data;
}

export async function getMarketplaceStartups() {
  const { data } = await api.get("/startups/marketplace/");
  return data;
}

export async function getStartup(id) {
  const { data } = await api.get(`/startups/${id}/`);
  return data;
}

export async function updateStartup(id, payload) {
  const { data } = await api.patch(`/startups/${id}/`, payload);
  return data;
}

export async function togglePublishStartup(id) {
  const { data } = await api.patch(`/startups/${id}/publish/`);
  return data;
}

export async function deleteStartup(id) {
  await api.delete(`/startups/${id}/`);
}
