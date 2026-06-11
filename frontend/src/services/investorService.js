import api from "./api";

export async function getInvestorPreferences() {
  const { data } = await api.get("/investors/preferences/");
  return data;
}

export async function saveInvestorPreferences(payload) {
  const { data } = await api.post("/investors/preferences/", payload);
  return data;
}

export async function getInvestorMatches() {
  const { data } = await api.get("/investors/matches/");
  return data;
}

export async function getWatchlist() {
  const { data } = await api.get("/watchlist/");
  return data;
}

export async function addToWatchlist(startupId) {
  const { data } = await api.post("/watchlist/", {
    startup: startupId,
  });
  return data;
}

export async function removeFromWatchlist(id) {
  await api.delete(`/watchlist/${id}/`);
}
