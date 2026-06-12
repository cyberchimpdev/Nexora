import api from "./api";

export async function getEntrepreneurProfile() {
  const { data } = await api.get("/entrepreneurs/profile/");
  return data;
}

export async function updateEntrepreneurProfile(payload) {
  const { data } = await api.patch("/entrepreneurs/profile/", payload);
  return data;
}

export async function getInvestorProfile() {
  const { data } = await api.get("/investors/profile/");
  return data;
}

export async function getPublicProfile(userId) {
  const { data } = await api.get(`/accounts/users/${userId}/profile/`);
  return data;
}

export async function updateInvestorProfile(payload) {
  const { data } = await api.patch("/investors/profile/", payload);
  return data;
}
