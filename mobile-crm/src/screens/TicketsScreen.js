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

function TicketCard({ ticket, onReply }) {
  const isOpen = ticket.status === "Open" || ticket.status === "In Progress";
  return (
    <View style={s.card}>
      <View style={[s.row, { justifyContent: "space-between", marginBottom: 6 }]}>
        <Text style={[s.badgeText, { color: colors.textMuted }]}>#{ticket.id}</Text>
        <View style={[s.badge, { backgroundColor: isOpen ? colors.warningLight : colors.successLight }]}>
          <Text style={[s.badgeText, { color: isOpen ? colors.warning : colors.success }]}>
            {ticket.status || "Open"}
          </Text>
        </View>
      </View>
      <Text style={[s.h3, { marginBottom: 6 }]} numberOfLines={2}>{ticket.subject || "Support Request"}</Text>
      <Text style={s.sub} numberOfLines={2}>{ticket.message || "—"}</Text>
      <View style={[s.row, { justifyContent: "space-between", marginTop: 10 }]}>
        <Text style={s.muted}>{ticket.customer_name || "Customer"}</Text>
        <TouchableOpacity
          style={[styles.replyBtn, { opacity: isOpen ? 1 : 0.5 }]}
          onPress={() => isOpen && onReply(ticket)}
        >
          <Ionicons name="chatbubble-outline" size={14} color={colors.brand} />
          <Text style={[s.badgeText, { color: colors.brand, marginLeft: 4 }]}>Reply</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function TicketsScreen({ onLogout }) {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [replyModal, setReplyModal] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [sending, setSending] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await api.tickets();
      const list = Array.isArray(data) ? data : (data.tickets || []);
      setTickets(list.sort((a, b) => (a.status === "Closed" ? 1 : -1)));
    } catch (e) {
      if (e.message === "UNAUTHORIZED") onLogout();
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(useCallback(() => { load(); }, []));

  const sendReply = async () => {
    if (!replyText.trim()) { Alert.alert("Empty reply", "Type a message."); return; }
    setSending(true);
    try {
      await api.replyTicket(replyModal.id, replyText.trim());
      Alert.alert("Sent", "Reply sent to customer.");
      setReplyModal(null);
      setReplyText("");
      load();
    } catch (e) {
      Alert.alert("Error", e.message);
    } finally {
      setSending(false);
    }
  };

  const open = tickets.filter(t => t.status !== "Closed" && t.status !== "Resolved");
  const closed = tickets.filter(t => t.status === "Closed" || t.status === "Resolved");

  return (
    <View style={s.screen}>
      <AppHeader title="Tickets" onLogout={onLogout} />
      <View style={styles.header}>
        <Text style={s.h1}>Support Tickets</Text>
        {open.length > 0 && (
          <View style={[s.badge, { backgroundColor: colors.warningLight }]}>
            <Text style={[s.badgeText, { color: colors.warning }]}>{open.length} open</Text>
          </View>
        )}
      </View>
      <FlatList
        data={tickets}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <TicketCard ticket={item} onReply={t => { setReplyModal(t); setReplyText(""); }} />
        )}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={load} tintColor={colors.brand} />}
        ListEmptyComponent={
          <View style={s.center}>
            <Ionicons name="chatbubbles-outline" size={48} color={colors.textMuted} />
            <Text style={[s.sub, { marginTop: 12 }]}>No tickets</Text>
          </View>
        }
        contentContainerStyle={tickets.length === 0 ? { flex: 1 } : { paddingBottom: 24 }}
      />

      <Modal visible={!!replyModal} transparent animationType="slide">
        <TouchableOpacity style={styles.overlay} onPress={() => setReplyModal(null)} />
        <View style={styles.sheet}>
          <Text style={s.h3} numberOfLines={2}>{replyModal?.subject}</Text>
          <Text style={[s.sub, { marginBottom: 14 }]}>{replyModal?.customer_name}</Text>
          <View style={styles.originalMsg}>
            <Text style={s.muted} numberOfLines={3}>{replyModal?.message}</Text>
          </View>
          <TextInput
            style={[s.input, { minHeight: 90, textAlignVertical: "top", marginTop: 10 }]}
            placeholder="Type your reply…"
            placeholderTextColor={colors.textMuted}
            multiline
            value={replyText}
            onChangeText={setReplyText}
          />
          <TouchableOpacity
            style={[s.btn, { backgroundColor: colors.brand }]}
            onPress={sendReply}
            disabled={sending}
          >
            {sending ? <ActivityIndicator color="#fff" /> : <Text style={s.btnText}>Send Reply</Text>}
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
  replyBtn: {
    flexDirection: "row", alignItems: "center", paddingVertical: 6,
    paddingHorizontal: 12, borderRadius: 8, backgroundColor: colors.brandLight,
  },
  overlay: { flex: 1, backgroundColor: "#00000050" },
  sheet: {
    backgroundColor: "#fff", borderTopLeftRadius: 20, borderTopRightRadius: 20,
    padding: 20, paddingBottom: 8,
  },
  originalMsg: {
    backgroundColor: "#F8FAFC", borderRadius: 8, padding: 10,
    borderLeftWidth: 3, borderLeftColor: colors.border,
  },
});
