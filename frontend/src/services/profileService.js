import api from "./api";

function getErrorMessage(error, fallback) {
  const data = error?.response?.data;

  if (typeof data === "string") return data;

  return (
    data?.detail || data?.error || data?.message || error?.message || fallback
  );
}

export async function getEntrepreneurProfile() {
  try {
    const { data } = await api.get("/entrepreneurs/profile/");
    return data;
  } catch (error) {
    throw new Error(
      getErrorMessage(error, "Failed to load entrepreneur profile."),
    );
  }
}

export async function updateEntrepreneurProfile(payload) {
  try {
    const { data } = await api.patch("/entrepreneurs/profile/", payload);
    return data;
  } catch (error) {
    throw new Error(
      getErrorMessage(error, "Failed to update entrepreneur profile."),
    );
  }
}

export async function getInvestorProfile() {
  try {
    const { data } = await api.get("/investors/profile/");
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Failed to load investor profile."));
  }
}

export async function updateInvestorProfile(payload) {
  try {
    const { data } = await api.patch("/investors/profile/", payload);
    return data;
  } catch (error) {
    throw new Error(
      getErrorMessage(error, "Failed to update investor profile."),
    );
  }
}

export async function getPublicProfile(userId) {
  if (!userId) {
    throw new Error("User ID is required.");
  }

  try {
    const { data } = await api.get(`/accounts/users/${userId}/profile/`);
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Failed to load public profile."));
  }
}
