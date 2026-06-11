import api from "./api";

export async function registerUser(payload) {
  const { data } = await api.post("/accounts/register/", payload);
  return data;
}

export async function loginUser(payload) {
  const { data } = await api.post("/accounts/login/", payload);
  return data;
}

export async function googleLogin(credential, role = "entrepreneur") {
  const { data } = await api.post("/accounts/google/", {
    credential,
    role,
  });

  return data;
}

export async function getMe() {
  const { data } = await api.get("/accounts/me/");
  return data;
}
