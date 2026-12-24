import * as SecureStore from "expo-secure-store";
import { API_URL } from "./config";

const TOKEN_KEY = "sfn_portal_token";

export const getToken = () => SecureStore.getItemAsync(TOKEN_KEY);
export const setToken = (t) => SecureStore.setItemAsync(TOKEN_KEY, t);
export const clearToken = () => SecureStore.deleteItemAsync(TOKEN_KEY);

async function req(method, path, body) {
  const token = await getToken();
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  if (res.status === 401) throw new Error("UNAUTHORIZED");
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || json.message || `HTTP ${res.status}`);
  return json;
}

export const portal = {
  login: (email, password) => req("POST", "/api/portal/login", { email, password }),
  loginPhone: (phone) => req("POST", "/api/portal/login", { phone }),
  me: () => req("GET", "/api/portal/me"),
  trips: () => req("GET", "/api/portal/trips"),
  invoices: () => req("GET", "/api/portal/invoices"),
  tickets: () => req("GET", "/api/portal/tickets"),
  createTicket: (subject, message) =>
    req("POST", "/api/portal/tickets", { subject, message }),
};
