import api from "./api";

export async function analyzeConcept(payload) {
  const { data } = await api.post("/ai/analyze-startup/", payload);
  return data;
}

export async function getDemoScenario() {
  const { data } = await api.get("/ai/demo-scenario/");
  return data;
}
