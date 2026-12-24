import React, { useState, useCallback } from "react";
import {
  View, Text, FlatList, TouchableOpacity, RefreshControl, StyleSheet, Linking, Alert,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { colors, s } from "../theme";
import { api } from "../api";
import { API_URL } from "../config";
import { AppHeader } from "../../App";

function InvoiceCard({ invoice }) {
  const paid = invoice.payment_status === "Paid" || invoice.paid;
  const statusColor = paid ? colors.success : colors.warning;

  const openPdf = () => {
    const url = `${API_URL}/api/invoices/${invoice.id}/pdf`;
    Linking.openURL(url).catch(() => Alert.alert("Error", "Could not open invoice PDF."));
  };

  return (
    <View style={s.card}>
      <View style={[s.row, { justifyContent: "space-between", marginBottom: 8 }]}>
        <Text style={s.h3}>{invoice.invoice_no || `INV-${invoice.id}`}</Text>
        <View style={[s.badge, { backgroundColor: statusColor + "20" }]}>
          <Text style={[s.badgeText, { color: statusColor }]}>{paid ? "Paid" : "Pending"}</Text>
        </View>
      </View>
      <InfoRow icon="person-outline" value={invoice.client_name || "—"} />
      <InfoRow icon="calendar-outline" value={invoice.invoice_date || "—"} />
      <View style={[s.row, { justifyContent: "space-between", marginTop: 8 }]}>
        <Text style={[s.h3, { color: colors.brand }]}>
          ₹{Number(invoice.total || invoice.amount || 0).toLocaleString("en-IN")}
        </Text>
        <TouchableOpacity style={styles.pdfBtn} onPress={openPdf}>
          <Ionicons name="document-outline" size={15} color={colors.brand} />
          <Text style={[s.badgeText, { color: colors.brand, marginLeft: 4 }]}>View PDF</Text>
        </TouchableOpacity>
      </View>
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

export default function InvoicesScreen({ onLogout }) {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await api.invoices();
      const list = Array.isArray(data) ? data : (data.invoices || []);
      setInvoices(list.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0)));
    } catch (e) {
      if (e.message === "UNAUTHORIZED") onLogout();
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(useCallback(() => { load(); }, []));

  return (
    <View style={s.screen}>
      <AppHeader title="Invoices" onLogout={onLogout} />
      <View style={styles.header}>
        <Text style={s.h1}>Invoices</Text>
        <Text style={styles.count}>{invoices.length}</Text>
      </View>
      <FlatList
        data={invoices}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => <InvoiceCard invoice={item} />}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={load} tintColor={colors.brand} />}
        ListEmptyComponent={
          <View style={s.center}>
            <Ionicons name="receipt-outline" size={48} color={colors.textMuted} />
            <Text style={[s.sub, { marginTop: 12 }]}>No invoices</Text>
          </View>
        }
        contentContainerStyle={invoices.length === 0 ? { flex: 1 } : { paddingBottom: 24 }}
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
  pdfBtn: {
    flexDirection: "row", alignItems: "center", paddingVertical: 7,
    paddingHorizontal: 12, borderRadius: 8, backgroundColor: colors.brandLight,
  },
});
