import React, { useState, useCallback } from "react";
import {
  View, Text, FlatList, TouchableOpacity, RefreshControl, Modal,
  TextInput, Alert, StyleSheet, ActivityIndicator, KeyboardAvoidingView, Platform,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { colors, s } from "../theme";
import { portal } from "../api";
import { AppHeader } from "../../App";

function TicketCard({ ticket }) {
  const open = ticket.status === "Open" || ticket.status === "In Progress";
  return (
    <View style={s.card}>
      <View style={[s.row, { justifyContent: "space-between", marginBottom: 6 }]}>
        <Text style={s.h3} numberOfLines={1}>{ticket.subject}</Text>
        <View style={[s.badge, { backgroundColor: open ? colors.warningLight : colors.successLight }]}>
          <Text style={[s.badgeText, { color: open ? colors.warning : colors.success }]}>
            {ticket.status || "Open"}
          </Text>
        </View>
      </View>
      <Text style={s.sub} numberOfLines={2}>{ticket.message}</Text>

      {/* Comments/replies */}
      {ticket.comments?.filter(c => !c.is_internal).map((c, i) => (
        <View key={i} style={[styles.replyBox, c.is_agent && styles.agentReply]}>
          <Text style={[s.muted, { fontWeight: "700", marginBottom: 3 }]}>
            {c.is_agent ? "Agent Reply" : "You"}
          </Text>
          <Text style={s.body}>{c.message}</Text>
        </View>
      ))}
    </View>
  );
}

export default function SupportScreen({ onLogout }) {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await portal.tickets();
      const list = Array.isArray(data) ? data : (data.tickets || []);
      setTickets(list.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0)));
    } catch (e) {
      if (e.message === "UNAUTHORIZED") onLogout();
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(useCallback(() => { load(); }, []));

  const submitTicket = async () => {
    if (!subject.trim() || !message.trim()) {
      Alert.alert("Required", "Please fill in both subject and message.");
      return;
    }
    setSending(true);
    try {
      await portal.createTicket(subject.trim(), message.trim());
      Alert.alert("Submitted", "Your support request has been submitted. We'll get back to you shortly.");
      setShowNew(false);
      setSubject("");
      setMessage("");
      load();
    } catch (e) {
      Alert.alert("Error", e.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <View style={s.screen}>
      <AppHeader title="Support" onLogout={onLogout} />
      <View style={styles.header}>
        <Text style={s.h1}>Support</Text>
        <TouchableOpacity style={styles.newBtn} onPress={() => setShowNew(true)}>
          <Ionicons name="add" size={18} color="#fff" />
          <Text style={[s.badgeText, { color: "#fff", marginLeft: 4 }]}>New Request</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tickets}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => <TicketCard ticket={item} />}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={load} tintColor={colors.brand} />}
        ListEmptyComponent={
          <View style={[s.center, { marginTop: 60 }]}>
            <Ionicons name="chatbubble-ellipses-outline" size={52} color={colors.textMuted} />
            <Text style={[s.h3, { marginTop: 14, color: colors.textSub }]}>No requests yet</Text>
            <Text style={[s.sub, { marginTop: 6, textAlign: "center", paddingHorizontal: 40 }]}>
              Need help? Tap "New Request" to contact your travel agent.
            </Text>
          </View>
        }
        contentContainerStyle={tickets.length === 0 ? { flex: 1 } : { paddingBottom: 24 }}
      />

      <Modal visible={showNew} transparent animationType="slide">
        <TouchableOpacity style={styles.overlay} onPress={() => setShowNew(false)} />
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined}>
          <View style={styles.sheet}>
            <Text style={[s.h2, { marginBottom: 16 }]}>New Support Request</Text>
            <Text style={styles.label}>Subject</Text>
            <TextInput
              style={s.input}
              placeholder="e.g. Hotel booking issue"
              placeholderTextColor={colors.textMuted}
              value={subject}
              onChangeText={setSubject}
            />
            <Text style={styles.label}>Message</Text>
            <TextInput
              style={[s.input, { minHeight: 100, textAlignVertical: "top" }]}
              placeholder="Describe your issue in detail…"
              placeholderTextColor={colors.textMuted}
              multiline
              value={message}
              onChangeText={setMessage}
            />
            <TouchableOpacity
              style={[s.btn, { backgroundColor: colors.brand }]}
              onPress={submitTicket}
              disabled={sending}
            >
              {sending ? <ActivityIndicator color="#fff" /> : <Text style={s.btnText}>Submit Request</Text>}
            </TouchableOpacity>
            <View style={{ height: 24 }} />
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8,
  },
  newBtn: {
    flexDirection: "row", alignItems: "center", backgroundColor: colors.brand,
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10,
  },
  replyBox: {
    marginTop: 10, padding: 10, backgroundColor: "#F8FAFC",
    borderRadius: 8, borderLeftWidth: 3, borderLeftColor: colors.border,
  },
  agentReply: { backgroundColor: colors.brandLight, borderLeftColor: colors.brand },
  overlay: { flex: 1, backgroundColor: "#00000050" },
  sheet: {
    backgroundColor: "#fff", borderTopLeftRadius: 22, borderTopRightRadius: 22,
    padding: 22, paddingBottom: 8,
  },
  label: { fontSize: 13, fontWeight: "600", color: colors.textSub, marginBottom: 6 },
});
