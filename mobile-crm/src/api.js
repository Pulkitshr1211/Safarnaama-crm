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
  leads: () => req("GET", "/api/leads"),
  updateLead: (id, data) => req("PATCH", `/api/leads/${id}`, data),
  // Notes are stored on the lead's notes field — append to existing
  addLeadNote: async (id, note) => {
    const leads = await req("GET", "/api/leads");
    const lead = Array.isArray(leads) ? leads.find(l => l.id == id) : null;
    const existing = lead?.notes || "";
    const timestamp = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
    const newNotes = existing ? `${existing}\n\n[${timestamp}] ${note}` : `[${timestamp}] ${note}`;
    return req("PATCH", `/api/leads/${id}`, { notes: newNotes });
  },
  trips: () => req("GET", "/api/portal/admin/trips"),
  postTripUpdate: (tripId, text, sendSms) =>
    req("POST", `/api/portal/admin/trips/${tripId}/updates`, { text, send_sms: sendSms }),
  tickets: () => req("GET", "/api/portal/admin/tickets"),
  replyTicket: (ticketId, message) =>
    req("POST", `/api/portal/admin/tickets/${ticketId}/comments`, { message, is_internal: false }),
  invoices: () => req("GET", "/api/invoices"),
};
