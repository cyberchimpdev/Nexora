import api from "./api";

function getErrorMessage(error, fallback) {
  const data = error?.response?.data;

  if (typeof data === "string") return data;

  return (
    data?.detail || data?.error || data?.message || error?.message || fallback
  );
}

export async function createStartup(payload) {
  try {
    const { data } = await api.post("/startups/", payload);
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Failed to create startup."));
  }
}

export async function getMyStartups() {
  try {
    const { data } = await api.get("/startups/my/");
    return Array.isArray(data) ? data : [];
  } catch (error) {
    throw new Error(getErrorMessage(error, "Failed to load your startups."));
  }
}

export async function getMarketplaceStartups() {
  try {
    const { data } = await api.get("/startups/marketplace/");
    return Array.isArray(data) ? data : [];
  } catch (error) {
    throw new Error(
      getErrorMessage(error, "Failed to load marketplace startups."),
    );
  }
}

export async function getStartup(id) {
  if (!id) {
    throw new Error("Startup ID is required.");
  }

  try {
    const { data } = await api.get(`/startups/${id}/`);
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Failed to load startup."));
  }
}

export async function updateStartup(id, payload) {
  if (!id) {
    throw new Error("Startup ID is required.");
  }

  try {
    const { data } = await api.patch(`/startups/${id}/`, payload);
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Failed to update startup."));
  }
}

export async function togglePublishStartup(id) {
  if (!id) {
    throw new Error("Startup ID is required.");
  }

  try {
    const { data } = await api.patch(`/startups/${id}/publish/`);
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Failed to update publish status."));
  }
}

export async function deleteStartup(id) {
  if (!id) {
    throw new Error("Startup ID is required.");
  }

  try {
    await api.delete(`/startups/${id}/`);
    return true;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Failed to delete startup."));
  }
}
