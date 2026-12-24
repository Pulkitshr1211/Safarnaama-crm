import * as SecureStore from "expo-secure-store";
import { API_URL } from "./config";

const TOKEN_KEY = "sfn_crm_token";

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

export const api = {
  login: (email, password) => req("POST", "/api/auth/login", { email, password }),
  dashboard: () => req("GET", "/api/analytics/dashboard"),
  leads: () => req("GET", "/api/leads"),
  updateLead: (id, data) => req("PUT", `/api/leads/${id}`, data),
  addLeadNote: (id, note) => req("POST", `/api/leads/${id}/notes`, { note }),
  trips: () => req("GET", "/api/portal/admin/trips"),
  postTripUpdate: (tripId, text, sendSms) =>
    req("POST", `/api/portal/admin/trips/${tripId}/updates`, { text, send_sms: sendSms }),
  tickets: () => req("GET", "/api/portal/admin/tickets"),
  replyTicket: (ticketId, message) =>
    req("POST", `/api/portal/admin/tickets/${ticketId}/comments`, { message, is_internal: false }),
  invoices: () => req("GET", "/api/invoices"),
};
