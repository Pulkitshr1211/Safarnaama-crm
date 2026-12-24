import React, { useState, useEffect } from "react";
import {
  View, Text, ScrollView, TouchableOpacity, TextInput, Alert,
  Linking, Modal, StyleSheet, KeyboardAvoidingView, Platform,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, s, statusColor } from "../theme";
import { api } from "../api";
import { AppHeader } from "../../App";

const STATUSES = [
  "New Enquiry", "Quoted", "Follow Up", "Negotiation",
  "Confirmed", "Booking In Progress", "Travelling", "Completed", "Lost / Cancelled",
];

export default function LeadDetailScreen({ route, navigation }) {
  const [lead, setLead] = useState(route.params.lead);
  const [note, setNote] = useState("");
  const [savingNote, setSavingNote] = useState(false);
  const [showStatus, setShowStatus] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const sc = statusColor(lead.status);

  const call = () => {
    if (!lead.phone) return;
    Linking.openURL(`tel:${lead.phone}`);
  };

  const whatsapp = () => {
    if (!lead.phone) return;
    const phone = lead.phone.replace(/\D/g, "");
    const msg = encodeURIComponent(`Hi ${lead.name}, this is regarding your ${lead.destination || "travel"} enquiry.`);
    Linking.openURL(`https://wa.me/91${phone}?text=${msg}`);
  };

  const saveNote = async () => {
    if (!note.trim()) return;
    setSavingNote(true);
    try {
      await api.addLeadNote(lead.id, note.trim());
      Alert.alert("Note saved", "Follow-up note added successfully.");
      setNote("");
    } catch (e) {
      Alert.alert("Error", e.message);
    } finally {
      setSavingNote(false);
    }
  };

  const changeStatus = async (status) => {
    setShowStatus(false);
    setUpdatingStatus(true);
    try {
      const updated = await api.updateLead(lead.id, { status });
      setLead((p) => ({ ...p, status }));
    } catch (e) {
      Alert.alert("Error", e.message);
    } finally {
      setUpdatingStatus(false);
    }
  };

  return (
    <KeyboardAvoidingView style={s.screen} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <AppHeader title={lead.name} showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        {/* Header Card */}
        <View style={[s.card, { marginTop: 12 }]}>
          <View style={[s.row, { justifyContent: "space-between", marginBottom: 10 }]}>
            <Text style={[s.h2, { flex: 1, marginRight: 8 }]}>{lead.name}</Text>
            <TouchableOpacity
              onPress={() => setShowStatus(true)}
              style={[s.badge, { backgroundColor: sc.bg, flexDirection: "row", gap: 4 }]}
            >
              <Text style={[s.badgeText, { color: sc.text }]}>{lead.status || "New"}</Text>
              <Ionicons name="chevron-down" size={11} color={sc.text} />
            </TouchableOpacity>
          </View>

          <InfoRow icon="location-outline" value={lead.destination || "—"} />
          <InfoRow icon="call-outline" value={lead.phone || "—"} />
          <InfoRow icon="mail-outline" value={lead.email || "—"} />
          <InfoRow icon="calendar-outline" value={lead.travel_date ? `Travel: ${lead.travel_date}` : "Date TBD"} />
          <InfoRow icon="people-outline" value={`${lead.pax || 2} Adults${lead.kids ? ` · ${lead.kids} Kids` : ""}`} />
          {lead.budget && <InfoRow icon="cash-outline" value={`Budget: ₹${Number(lead.budget).toLocaleString("en-IN")}`} />}
        </View>

        {/* Quick Actions */}
        <Text style={s.sectionTitle}>Quick Actions</Text>
        <View style={[s.row, { paddingHorizontal: 16, gap: 10 }]}>
          <ActionBtn icon="call" label="Call" color={colors.success} onPress={call} />
          <ActionBtn icon="logo-whatsapp" label="WhatsApp" color="#25D366" onPress={whatsapp} />
        </View>

        {/* Notes */}
        <Text style={s.sectionTitle}>Add Follow-up Note</Text>
        <View style={[s.card, { gap: 10 }]}>
          <TextInput
            style={[s.input, { minHeight: 80, textAlignVertical: "top", marginBottom: 0 }]}
            placeholder="Write a note about this lead…"
            placeholderTextColor={colors.textMuted}
            multiline
            value={note}
            onChangeText={setNote}
          />
          <TouchableOpacity
            style={[s.btn, { backgroundColor: colors.brand }]}
            onPress={saveNote}
            disabled={savingNote}
          >
            {savingNote ? <ActivityIndicator color="#fff" /> : <Text style={s.btnText}>Save Note</Text>}
          </TouchableOpacity>
        </View>

        {/* Lead Notes / existing */}
        {lead.notes ? (
          <>
            <Text style={s.sectionTitle}>Existing Notes</Text>
            <View style={s.card}>
              <Text style={s.body}>{lead.notes}</Text>
            </View>
          </>
        ) : null}
      </ScrollView>

      {/* Status picker modal */}
      <Modal visible={showStatus} transparent animationType="slide">
        <TouchableOpacity style={styles.modalOverlay} onPress={() => setShowStatus(false)} />
        <View style={styles.statusSheet}>
          <Text style={[s.h3, { marginBottom: 12, paddingHorizontal: 16 }]}>Change Status</Text>
          {STATUSES.map((st) => {
            const sc2 = statusColor(st);
            return (
              <TouchableOpacity key={st} style={styles.statusRow} onPress={() => changeStatus(st)}>
                <View style={[styles.statusDot, { backgroundColor: sc2.text }]} />
                <Text style={[s.body, { color: lead.status === st ? colors.brand : colors.text }]}>{st}</Text>
                {lead.status === st && <Ionicons name="checkmark" size={18} color={colors.brand} />}
              </TouchableOpacity>
            );
          })}
          <View style={{ height: 24 }} />
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

function InfoRow({ icon, value }) {
  return (
    <View style={[s.row, { gap: 8, marginBottom: 6 }]}>
      <Ionicons name={icon} size={15} color={colors.textMuted} />
      <Text style={s.body} numberOfLines={1}>{value}</Text>
    </View>
  );
}

function ActionBtn({ icon, label, color, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.actionBtn, { backgroundColor: color + "15", borderColor: color + "40", flex: 1 }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Ionicons name={icon} size={22} color={color} />
      <Text style={[s.body, { color, fontWeight: "600", marginTop: 4 }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  actionBtn: {
    borderRadius: 12, borderWidth: 1.5, padding: 16,
    alignItems: "center", justifyContent: "center",
  },
  modalOverlay: { flex: 1, backgroundColor: "#00000050" },
  statusSheet: {
    backgroundColor: "#fff", borderTopLeftRadius: 20, borderTopRightRadius: 20,
    paddingTop: 20, paddingBottom: 8,
  },
  statusRow: {
    flexDirection: "row", alignItems: "center", gap: 12,
    paddingHorizontal: 20, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  statusDot: { width: 10, height: 10, borderRadius: 5 },
});
