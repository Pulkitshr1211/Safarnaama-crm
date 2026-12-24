import React, { useEffect, useState, useCallback } from "react";
import {
  View, Text, ScrollView, RefreshControl, TouchableOpacity, StyleSheet,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { colors, s } from "../theme";
import { api } from "../api";

function StatCard({ icon, label, value, color, bg }) {
  return (
    <View style={[styles.statCard, { backgroundColor: bg || colors.brandLight }]}>
      <Ionicons name={icon} size={22} color={color || colors.brand} />
      <Text style={[styles.statValue, { color: color || colors.brand }]}>{value ?? "—"}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export default function DashboardScreen({ onLogout }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const d = await api.dashboard();
      setData(d);
    } catch (e) {
      if (e.message === "UNAUTHORIZED") onLogout();
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(useCallback(() => { load(); }, []));

  const stats = data || {};

  return (
    <ScrollView
      style={s.screen}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={load} tintColor={colors.brand} />}
    >
      <View style={styles.header}>
        <Text style={s.h1}>Dashboard</Text>
        <TouchableOpacity onPress={onLogout} style={styles.logoutBtn}>
          <Ionicons name="log-out-outline" size={22} color={colors.textSub} />
        </TouchableOpacity>
      </View>

      <Text style={s.sectionTitle}>Leads Overview</Text>
      <View style={styles.statsGrid}>
        <StatCard icon="people-outline" label="Total Leads" value={stats.total_leads}
          color={colors.brand} bg={colors.brandLight} />
        <StatCard icon="checkmark-circle-outline" label="Confirmed" value={stats.confirmed_leads}
          color={colors.success} bg={colors.successLight} />
        <StatCard icon="time-outline" label="Follow-ups" value={stats.followup_leads}
          color={colors.warning} bg={colors.warningLight} />
        <StatCard icon="close-circle-outline" label="Lost" value={stats.lost_leads}
          color={colors.danger} bg={colors.dangerLight} />
      </View>

      <Text style={s.sectionTitle}>Revenue</Text>
      <View style={[s.card, styles.revenueCard]}>
        <View style={styles.revenueRow}>
          <Text style={styles.revenueLabel}>Total Revenue</Text>
          <Text style={styles.revenueValue}>
            ₹{Number(stats.total_revenue || 0).toLocaleString("en-IN")}
          </Text>
        </View>
        <View style={s.divider} />
        <View style={styles.revenueRow}>
          <Text style={styles.revenueLabel}>This Month</Text>
          <Text style={[styles.revenueValue, { color: colors.success }]}>
            ₹{Number(stats.month_revenue || 0).toLocaleString("en-IN")}
          </Text>
        </View>
        <View style={s.divider} />
        <View style={styles.revenueRow}>
          <Text style={styles.revenueLabel}>Pending Collection</Text>
          <Text style={[styles.revenueValue, { color: colors.warning }]}>
            ₹{Number(stats.pending_revenue || 0).toLocaleString("en-IN")}
          </Text>
        </View>
      </View>

      <Text style={s.sectionTitle}>Active Trips</Text>
      <View style={[s.card, styles.revenueCard]}>
        <View style={styles.revenueRow}>
          <Ionicons name="airplane-outline" size={18} color={colors.brand} />
          <Text style={styles.revenueLabel}> Trips in Progress</Text>
          <Text style={[styles.revenueValue, { color: colors.brand }]}>
            {stats.active_trips ?? "—"}
          </Text>
        </View>
        <View style={s.divider} />
        <View style={styles.revenueRow}>
          <Ionicons name="ticket-outline" size={18} color={colors.warning} />
          <Text style={styles.revenueLabel}> Open Tickets</Text>
          <Text style={[styles.revenueValue, { color: colors.warning }]}>
            {stats.open_tickets ?? "—"}
          </Text>
        </View>
      </View>

      <View style={{ height: 24 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8,
  },
  logoutBtn: { padding: 6 },
  statsGrid: {
    flexDirection: "row", flexWrap: "wrap", paddingHorizontal: 10, gap: 0,
  },
  statCard: {
    width: "46%", margin: "2%", borderRadius: 12, padding: 16,
    alignItems: "flex-start", gap: 6,
  },
  statValue: { fontSize: 26, fontWeight: "800" },
  statLabel: { fontSize: 12, color: colors.textSub, fontWeight: "500" },
  revenueCard: { gap: 0 },
  revenueRow: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    paddingVertical: 2,
  },
  revenueLabel: { fontSize: 14, color: colors.textSub, flex: 1 },
  revenueValue: { fontSize: 16, fontWeight: "700", color: colors.text },
});
