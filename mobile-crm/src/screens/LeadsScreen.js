import React, { useState, useCallback } from "react";
import {
  View, Text, FlatList, TextInput, TouchableOpacity,
  RefreshControl, StyleSheet,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { colors, s, statusColor } from "../theme";
import { api } from "../api";
import { AppHeader } from "../../App";

function LeadCard({ lead, onPress }) {
  const sc = statusColor(lead.status);
  return (
    <TouchableOpacity style={s.card} onPress={onPress} activeOpacity={0.7}>
      <View style={[s.row, { justifyContent: "space-between", marginBottom: 6 }]}>
        <Text style={s.h3} numberOfLines={1}>{lead.name}</Text>
        <View style={[s.badge, { backgroundColor: sc.bg }]}>
          <Text style={[s.badgeText, { color: sc.text }]}>{lead.status || "New"}</Text>
        </View>
      </View>
      <View style={[s.row, { gap: 12, marginBottom: 4 }]}>
        <Ionicons name="location-outline" size={13} color={colors.textMuted} />
        <Text style={s.sub} numberOfLines={1}>{lead.destination || "No destination"}</Text>
      </View>
      <View style={[s.row, { justifyContent: "space-between" }]}>
        <View style={s.row}>
          <Ionicons name="call-outline" size={13} color={colors.textMuted} />
          <Text style={[s.muted, { marginLeft: 4 }]}>{lead.phone || "—"}</Text>
        </View>
        <Text style={s.muted}>{lead.travel_date || "Date TBD"}</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function LeadsScreen({ navigation, onLogout }) {
  const [leads, setLeads] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await api.leads();
      const list = Array.isArray(data) ? data : (data.leads || []);
      setLeads(list);
      setFiltered(list);
    } catch (e) {
      if (e.message === "UNAUTHORIZED") onLogout();
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(useCallback(() => { load(); }, []));

  const onSearch = (q) => {
    setSearch(q);
    if (!q.trim()) { setFiltered(leads); return; }
    const ql = q.toLowerCase();
    setFiltered(leads.filter(l =>
      (l.name || "").toLowerCase().includes(ql) ||
      (l.phone || "").includes(q) ||
      (l.destination || "").toLowerCase().includes(ql) ||
      (l.status || "").toLowerCase().includes(ql)
    ));
  };

  return (
    <View style={s.screen}>
      <AppHeader title="Leads" onLogout={onLogout} />
      <View style={styles.header}>
        <Text style={s.h1}>Leads</Text>
        <Text style={styles.count}>{filtered.length}</Text>
      </View>
      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={18} color={colors.textMuted} style={{ marginRight: 8 }} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search name, phone, destination…"
          placeholderTextColor={colors.textMuted}
          value={search}
          onChangeText={onSearch}
          clearButtonMode="while-editing"
        />
      </View>
      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <LeadCard lead={item} onPress={() => navigation.navigate("LeadDetail", { lead: item })} />
        )}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={load} tintColor={colors.brand} />}
        ListEmptyComponent={
          <View style={s.center}>
            <Ionicons name="people-outline" size={48} color={colors.textMuted} />
            <Text style={[s.sub, { marginTop: 12 }]}>No leads found</Text>
          </View>
        }
        contentContainerStyle={filtered.length === 0 ? { flex: 1 } : { paddingBottom: 24 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8,
  },
  count: {
    fontSize: 13, fontWeight: "700", color: colors.brand,
    backgroundColor: colors.brandLight, paddingHorizontal: 10,
    paddingVertical: 4, borderRadius: 20,
  },
  searchBox: {
    flexDirection: "row", alignItems: "center", backgroundColor: "#fff",
    borderRadius: 10, marginHorizontal: 16, marginBottom: 10,
    paddingHorizontal: 12, paddingVertical: 10,
    borderWidth: 1, borderColor: colors.border,
  },
  searchInput: { flex: 1, fontSize: 14, color: colors.text },
});
