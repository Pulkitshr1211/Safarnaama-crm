import React, { useState, useCallback } from "react";
import {
  View, Text, ScrollView, RefreshControl, StyleSheet,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { colors, s } from "../theme";
import { api } from "../api";
import { AppHeader } from "../../App";

function StatCard({ icon, label, value, color, bg }) {
  return (
    <View style={[styles.statCard, { backgroundColor: bg || colors.brandLight }]}>
      <Ionicons name={icon} size={22} color={color || colors.brand} />
      <Text style={[styles.statValue, { color: color || colors.brand }]}>{value ?? "—"}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function computeStats(leads, invoices) {
  const total = leads.length;
  const confirmed = leads.filter(l => (l.status || "").toLowerCase().includes("confirm")).length;
  const followup = leads.filter(l => {
    const st = (l.status || "").toLowerCase();
    return st.includes("follow") || st.includes("quoted") || st.includes("negotiat");
  }).length;
  const lost = leads.filter(l => {
    const st = (l.status || "").toLowerCase();
    return st.includes("lost") || st.includes("cancel");
  }).length;

  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const totalRev = invoices.reduce((sum, inv) => sum + Number(inv.total || inv.amount || 0), 0);
  const monthRev = invoices
    .filter(inv => new Date(inv.created_at || 0) >= monthStart)
    .reduce((sum, inv) => sum + Number(inv.total || inv.amount || 0), 0);
  const pending = invoices
    .filter(inv => inv.payment_status !== "Paid" && !inv.paid)
    .reduce((sum, inv) => sum + Number(inv.total || inv.amount || 0), 0);

  return { total, confirmed, followup, lost, totalRev, monthRev, pending };
}

export default function DashboardScreen({ onLogout }) {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [leadsData, invoicesData] = await Promise.all([
        api.leads(),
        api.invoices().catch(() => []),
      ]);
      const leads = Array.isArray(leadsData) ? leadsData : (leadsData.leads || []);
      const invoices = Array.isArray(invoicesData) ? invoicesData : (invoicesData.invoices || []);
      setStats(computeStats(leads, invoices));
    } catch (e) {
      if (e.message === "UNAUTHORIZED") onLogout();
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(useCallback(() => { load(); }, []));

  return (
    <View style={s.screen}>
      <AppHeader title="Dashboard" onLogout={onLogout} />
      <ScrollView
        refreshControl={<RefreshControl refreshing={loading} onRefresh={load} tintColor={colors.brand} />}
      >
        <Text style={s.sectionTitle}>Leads Overview</Text>
        <View style={styles.statsGrid}>
          <StatCard icon="people-outline" label="Total Leads" value={stats.total}
            color={colors.brand} bg={colors.brandLight} />
          <StatCard icon="checkmark-circle-outline" label="Confirmed" value={stats.confirmed}
            color={colors.success} bg={colors.successLight} />
          <StatCard icon="time-outline" label="Follow-ups" value={stats.followup}
            color={colors.warning} bg={colors.warningLight} />
          <StatCard icon="close-circle-outline" label="Lost" value={stats.lost}
            color={colors.danger} bg={colors.dangerLight} />
        </View>

        <Text style={s.sectionTitle}>Revenue</Text>
        <View style={[s.card, { gap: 0 }]}>
          <RevenueRow label="Total Revenue" value={stats.totalRev} color={colors.text} />
          <View style={s.divider} />
          <RevenueRow label="This Month" value={stats.monthRev} color={colors.success} />
          <View style={s.divider} />
          <RevenueRow label="Pending Collection" value={stats.pending} color={colors.warning} />
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

function RevenueRow({ label, value, color }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 4 }}>
      <Text style={[s.sub, { flex: 1 }]}>{label}</Text>
      <Text style={{ fontSize: 16, fontWeight: "700", color: color || colors.text }}>
        ₹{Number(value || 0).toLocaleString("en-IN")}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  statsGrid: { flexDirection: "row", flexWrap: "wrap", paddingHorizontal: 10 },
  statCard: { width: "46%", margin: "2%", borderRadius: 12, padding: 16, alignItems: "flex-start", gap: 6 },
  statValue: { fontSize: 26, fontWeight: "800" },
  statLabel: { fontSize: 12, color: colors.textSub, fontWeight: "500" },
});
