import { StyleSheet } from "react-native";

export const colors = {
  brand: "#1A6B8A",
  brandLight: "#E8F4F8",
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
};

export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  card: {
    backgroundColor: colors.card, borderRadius: 14, padding: 16,
    marginHorizontal: 16, marginBottom: 12,
    shadowColor: "#000", shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07, shadowRadius: 6, elevation: 2,
  },
  row: { flexDirection: "row", alignItems: "center" },
  h1: { fontSize: 22, fontWeight: "800", color: colors.text },
  h2: { fontSize: 18, fontWeight: "700", color: colors.text },
  h3: { fontSize: 15, fontWeight: "600", color: colors.text },
  body: { fontSize: 14, color: colors.text, lineHeight: 20 },
  sub: { fontSize: 13, color: colors.textSub },
  muted: { fontSize: 12, color: colors.textMuted },
  badge: { paddingHorizontal: 9, paddingVertical: 3, borderRadius: 20, alignSelf: "flex-start" },
  badgeText: { fontSize: 11, fontWeight: "700" },
  btn: {
    borderRadius: 12, paddingVertical: 14, paddingHorizontal: 20,
    alignItems: "center", justifyContent: "center",
  },
  btnText: { fontSize: 15, fontWeight: "700", color: "#fff" },
  input: {
    backgroundColor: "#F1F5F9", borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 12,
    fontSize: 15, color: colors.text, marginBottom: 12,
    borderWidth: 1, borderColor: colors.border,
  },
  sectionTitle: {
    fontSize: 11, fontWeight: "700", color: colors.textMuted,
    letterSpacing: 0.9, textTransform: "uppercase",
    marginHorizontal: 16, marginTop: 20, marginBottom: 8,
  },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: 10 },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
});
