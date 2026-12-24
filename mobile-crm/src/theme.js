import { StyleSheet } from "react-native";
import { BRAND, BRAND_LIGHT } from "./config";

export { BRAND, BRAND_LIGHT };

export const colors = {
  brand: BRAND,
  brandLight: BRAND_LIGHT,
  bg: "#F7F9FC",
  card: "#FFFFFF",
  border: "#E2E8F0",
  text: "#0F172A",
  textSub: "#64748B",
  textMuted: "#94A3B8",
  success: "#16A34A",
  successLight: "#DCFCE7",
  warning: "#D97706",
  warningLight: "#FEF3C7",
  danger: "#DC2626",
  dangerLight: "#FEE2E2",
  purple: "#7C3AED",
  purpleLight: "#EDE9FE",
};

export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  row: { flexDirection: "row", alignItems: "center" },
  h1: { fontSize: 22, fontWeight: "700", color: colors.text },
  h2: { fontSize: 17, fontWeight: "700", color: colors.text },
  h3: { fontSize: 15, fontWeight: "600", color: colors.text },
  body: { fontSize: 14, color: colors.text, lineHeight: 20 },
  sub: { fontSize: 13, color: colors.textSub },
  muted: { fontSize: 12, color: colors.textMuted },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  badgeText: { fontSize: 11, fontWeight: "600" },
  btn: {
    borderRadius: 10,
    paddingVertical: 13,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  btnText: { fontSize: 15, fontWeight: "700", color: "#fff" },
  input: {
    backgroundColor: "#F1F5F9",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.text,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.textMuted,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 8,
  },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: 12 },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
});

export const statusColor = (status = "") => {
  const s = status.toLowerCase();
  if (s.includes("new") || s.includes("enquiry")) return { bg: colors.brandLight, text: colors.brand };
  if (s.includes("confirm")) return { bg: colors.successLight, text: colors.success };
  if (s.includes("cancel") || s.includes("lost")) return { bg: colors.dangerLight, text: colors.danger };
  if (s.includes("follow") || s.includes("quote")) return { bg: colors.warningLight, text: colors.warning };
  if (s.includes("travel") || s.includes("active")) return { bg: colors.purpleLight, text: colors.purple };
  return { bg: "#F1F5F9", text: colors.textSub };
};
