import React, { useState, useCallback } from "react";
import {
  View, Text, FlatList, TouchableOpacity, RefreshControl,
  Modal, TextInput, Alert, StyleSheet, ActivityIndicator,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { colors, s } from "../theme";
import { api } from "../api";
import { AppHeader } from "../../App";

function TripCard({ trip, onUpdate }) {
  const statusColor = trip.status === "Active" ? colors.success : colors.warning;
  return (
    <View style={s.card}>
      <View style={[s.row, { justifyContent: "space-between", marginBottom: 8 }]}>
        <Text style={s.h3} numberOfLines={1}>{trip.customer_name || "Guest"}</Text>
        <View style={[s.badge, { backgroundColor: statusColor + "20" }]}>
          <Text style={[s.badgeText, { color: statusColor }]}>{trip.status || "Active"}</Text>
        </View>
      </View>
      <InfoRow icon="location-outline" value={trip.destination || "—"} />
      <InfoRow icon="calendar-outline" value={`${trip.start_date || "?"} → ${trip.end_date || "?"}`} />
      <InfoRow icon="call-outline" value={trip.customer_phone || "—"} />
      <TouchableOpacity
        style={[s.btn, { backgroundColor: colors.brand, marginTop: 10 }]}
        onPress={() => onUpdate(trip)}
      >
        <Text style={s.btnText}>Post Update</Text>
      </TouchableOpacity>
    </View>
  );
}

function InfoRow({ icon, value }) {
  return (
    <View style={[s.row, { gap: 8, marginBottom: 5 }]}>
      <Ionicons name={icon} size={14} color={colors.textMuted} />
      <Text style={s.sub} numberOfLines={1}>{value}</Text>
    </View>
  );
}

export default function TripsScreen({ onLogout }) {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(false);
  const [updateModal, setUpdateModal] = useState(null);
  const [updateText, setUpdateText] = useState("");
  const [sending, setSending] = useState(false);
  const [sendSms, setSendSms] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const data = await api.trips();
      const list = Array.isArray(data) ? data : (data.trips || []);
      setTrips(list.filter(t => t.status !== "Completed" && t.status !== "Cancelled"));
    } catch (e) {
      if (e.message === "UNAUTHORIZED") onLogout();
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(useCallback(() => { load(); }, []));

  const postUpdate = async () => {
    if (!updateText.trim()) { Alert.alert("Empty update", "Write something before posting."); return; }
    setSending(true);
    try {
      await api.postTripUpdate(updateModal.id, updateText.trim(), sendSms);
      Alert.alert("Posted", "Update sent to customer.");
      setUpdateModal(null);
      setUpdateText("");
    } catch (e) {
      Alert.alert("Error", e.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <View style={s.screen}>
      <AppHeader title="Trips" onLogout={onLogout} />
      <View style={styles.header}>
        <Text style={s.h1}>Active Trips</Text>
        <Text style={styles.count}>{trips.length}</Text>
      </View>
      <FlatList
        data={trips}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => <TripCard trip={item} onUpdate={t => { setUpdateModal(t); setUpdateText(""); }} />}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={load} tintColor={colors.brand} />}
        ListEmptyComponent={
          <View style={s.center}>
            <Ionicons name="airplane-outline" size={48} color={colors.textMuted} />
            <Text style={[s.sub, { marginTop: 12 }]}>No active trips</Text>
          </View>
        }
        contentContainerStyle={trips.length === 0 ? { flex: 1 } : { paddingBottom: 24 }}
      />

      <Modal visible={!!updateModal} transparent animationType="slide">
        <TouchableOpacity style={styles.overlay} onPress={() => setUpdateModal(null)} />
        <View style={styles.sheet}>
          <Text style={s.h3}>Post Update — {updateModal?.customer_name}</Text>
          <Text style={[s.sub, { marginBottom: 14 }]}>{updateModal?.destination}</Text>
          <TextInput
            style={[s.input, { minHeight: 100, textAlignVertical: "top" }]}
            placeholder="e.g. Your flight is confirmed for tomorrow 10 AM. Hotel check-in at 2 PM."
            placeholderTextColor={colors.textMuted}
            multiline
            value={updateText}
            onChangeText={setUpdateText}
          />
          <TouchableOpacity style={[s.row, { gap: 10, marginBottom: 14 }]} onPress={() => setSendSms(p => !p)}>
            <View style={[styles.checkbox, sendSms && { backgroundColor: colors.brand, borderColor: colors.brand }]}>
              {sendSms && <Ionicons name="checkmark" size={14} color="#fff" />}
            </View>
            <Text style={s.body}>Also send SMS</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[s.btn, { backgroundColor: colors.brand }]}
            onPress={postUpdate}
            disabled={sending}
          >
            {sending ? <ActivityIndicator color="#fff" /> : <Text style={s.btnText}>Send Update</Text>}
          </TouchableOpacity>
          <View style={{ height: 24 }} />
        </View>
      </Modal>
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
  overlay: { flex: 1, backgroundColor: "#00000050" },
  sheet: {
    backgroundColor: "#fff", borderTopLeftRadius: 20, borderTopRightRadius: 20,
    padding: 20, paddingBottom: 8,
  },
  checkbox: {
    width: 22, height: 22, borderRadius: 6, borderWidth: 2,
    borderColor: colors.border, alignItems: "center", justifyContent: "center",
  },
});
