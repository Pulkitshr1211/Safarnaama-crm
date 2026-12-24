import React, { useState, useCallback } from "react";
import {
  View, Text, ScrollView, RefreshControl, StyleSheet, TouchableOpacity,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { colors, s } from "../theme";
import { portal } from "../api";
import { AppHeader } from "../../App";

function InfoChip({ icon, label }) {
  return (
    <View style={[s.row, { gap: 5, backgroundColor: colors.brandLight, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6, marginRight: 8, marginBottom: 8 }]}>
      <Ionicons name={icon} size={13} color={colors.brand} />
      <Text style={[s.badgeText, { color: colors.brand }]}>{label}</Text>
    </View>
  );
}

function UpdateItem({ update }) {
  return (
    <View style={styles.updateItem}>
      <View style={styles.updateDot} />
      <View style={{ flex: 1 }}>
        <Text style={s.body}>{update.text || update.message}</Text>
        <Text style={[s.muted, { marginTop: 3 }]}>{update.created_at ? new Date(update.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : ""}</Text>
      </View>
    </View>
  );
}

export default function TripScreen({ onLogout }) {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(0);

  const load = async () => {
    setLoading(true);
    try {
      const data = await portal.trip();
      // endpoint returns single trip object or null
      if (data && data.id) setTrips([data]);
      else setTrips([]);
    } catch (e) {
      if (e.message === "UNAUTHORIZED") onLogout();
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(useCallback(() => { load(); }, []));

  const trip = trips[selected];

  if (!loading && trips.length === 0) {
    return (
      <View style={s.screen}>
        <AppHeader title="My Trip" onLogout={onLogout} />
        <View style={[s.center, { flex: 1 }]}>
          <Ionicons name="airplane-outline" size={56} color={colors.textMuted} />
          <Text style={[s.h3, { marginTop: 14, color: colors.textSub }]}>No active trip</Text>
          <Text style={[s.sub, { marginTop: 6, textAlign: "center", paddingHorizontal: 32 }]}>
            Your upcoming trip details will appear here once confirmed.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={s.screen}>
      <AppHeader title="My Trip" onLogout={onLogout} />
    <ScrollView
      refreshControl={<RefreshControl refreshing={loading} onRefresh={load} tintColor={colors.brand} />}
    >
      {/* Trip selector tabs */}
      {trips.length > 1 && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabs}>
          {trips.map((t, i) => (
            <TouchableOpacity
              key={t.id}
              style={[styles.tab, selected === i && styles.tabActive]}
              onPress={() => setSelected(i)}
            >
              <Text style={[styles.tabText, selected === i && { color: colors.brand }]} numberOfLines={1}>
                {t.destination || `Trip ${i + 1}`}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {trip && (
        <>
          {/* Hero Card */}
          <View style={[s.card, styles.heroCard]}>
            <View style={[s.row, { justifyContent: "space-between", marginBottom: 10 }]}>
              <Text style={[s.h2, { flex: 1 }]}>{trip.destination}</Text>
              <View style={[s.badge, { backgroundColor: colors.successLight }]}>
                <Text style={[s.badgeText, { color: colors.success }]}>{trip.status || "Confirmed"}</Text>
              </View>
            </View>
            <View style={[s.row, { flexWrap: "wrap" }]}>
              <InfoChip icon="calendar-outline" label={`${trip.start_date || "?"} → ${trip.end_date || "?"}`} />
              <InfoChip icon="people-outline" label={`${trip.pax || 2} Adults${trip.kids ? ` · ${trip.kids} Kids` : ""}`} />
            </View>
          </View>

          {/* Day-wise itinerary */}
          {trip.days?.length > 0 && (
            <>
              <Text style={s.sectionTitle}>Itinerary</Text>
              {trip.days.map((d, i) => (
                <View key={i} style={[s.card, { paddingVertical: 14 }]}>
                  <View style={[s.row, { gap: 10, marginBottom: 6 }]}>
                    <View style={styles.dayBadge}>
                      <Text style={styles.dayNum}>Day {d.day}</Text>
                    </View>
                    <Text style={s.h3} numberOfLines={1}>{d.title || d.location || d.place || ""}</Text>
                  </View>
                  {(Array.isArray(d.activities) ? d.activities : [d.activities]).filter(Boolean).map((act, ai) => (
                    <View key={ai} style={[s.row, { gap: 8, marginLeft: 4, marginBottom: 4 }]}>
                      <Ionicons name="ellipse" size={6} color={colors.brand} />
                      <Text style={s.body}>{typeof act === "object" ? act.title : act}</Text>
                    </View>
                  ))}
                  {d.hotel ? (
                    <View style={[s.row, { gap: 8, marginTop: 6 }]}>
                      <Ionicons name="bed-outline" size={14} color={colors.textMuted} />
                      <Text style={s.sub}>{d.hotel}</Text>
                    </View>
                  ) : null}
                </View>
              ))}
            </>
          )}

          {/* Updates */}
          {trip.updates?.length > 0 && (
            <>
              <Text style={s.sectionTitle}>Trip Updates</Text>
              <View style={s.card}>
                {trip.updates.map((u, i) => (
                  <UpdateItem key={i} update={u} />
                ))}
              </View>
            </>
          )}

          {/* Inclusions / Exclusions */}
          {(trip.inclusions?.length || trip.exclusions?.length) ? (
            <>
              <Text style={s.sectionTitle}>Package Details</Text>
              <View style={s.card}>
                {trip.inclusions?.length > 0 && (
                  <>
                    <Text style={[s.h3, { color: colors.success, marginBottom: 8 }]}>Inclusions</Text>
                    {(Array.isArray(trip.inclusions) ? trip.inclusions : [trip.inclusions]).map((item, i) => (
                      <View key={i} style={[s.row, { gap: 8, marginBottom: 5 }]}>
                        <Ionicons name="checkmark-circle" size={16} color={colors.success} />
                        <Text style={s.body}>{item}</Text>
                      </View>
                    ))}
                  </>
                )}
                {trip.inclusions?.length && trip.exclusions?.length ? <View style={s.divider} /> : null}
                {trip.exclusions?.length > 0 && (
                  <>
                    <Text style={[s.h3, { color: colors.danger, marginBottom: 8 }]}>Exclusions</Text>
                    {(Array.isArray(trip.exclusions) ? trip.exclusions : [trip.exclusions]).map((item, i) => (
                      <View key={i} style={[s.row, { gap: 8, marginBottom: 5 }]}>
                        <Ionicons name="close-circle" size={16} color={colors.danger} />
                        <Text style={s.body}>{item}</Text>
                      </View>
                    ))}
                  </>
                )}
              </View>
            </>
          ) : null}
        </>
      )}
      <View style={{ height: 24 }} />
    </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  tabs: { paddingHorizontal: 12, paddingVertical: 12 },
  tab: {
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, marginRight: 8,
    backgroundColor: "#fff", borderWidth: 1, borderColor: colors.border,
  },
  tabActive: { backgroundColor: colors.brandLight, borderColor: colors.brand },
  tabText: { fontSize: 13, fontWeight: "600", color: colors.textSub },
  heroCard: { marginTop: 12 },
  dayBadge: {
    backgroundColor: colors.brand, borderRadius: 8,
    paddingHorizontal: 8, paddingVertical: 3,
  },
  dayNum: { fontSize: 11, fontWeight: "700", color: "#fff" },
  updateItem: {
    flexDirection: "row", gap: 12, paddingVertical: 10,
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  updateDot: {
    width: 10, height: 10, borderRadius: 5, backgroundColor: colors.brand,
    marginTop: 5, flexShrink: 0,
  },
});
