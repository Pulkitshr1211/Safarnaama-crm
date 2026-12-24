import React, { useState, useCallback } from "react";
import {
  View, Text, ScrollView, RefreshControl, StyleSheet, TouchableOpacity, Linking, Alert,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { colors, s } from "../theme";
import { portal } from "../api";
import { API_URL } from "../config";
import { AppHeader } from "../../App";

function VoucherCard({ voucher }) {
  const openPdf = () => {
    const url = `${API_URL}/api/portal/vouchers/${voucher.id}/pdf`;
    Linking.openURL(url).catch(() => Alert.alert("Error", "Could not open voucher."));
  };

  return (
    <View style={s.card}>
      <View style={[s.row, { justifyContent: "space-between", marginBottom: 10 }]}>
        <View>
          <Text style={s.h3}>{voucher.voucher_no || `VCH-${voucher.id}`}</Text>
          <Text style={[s.sub, { marginTop: 2 }]}>{voucher.voucher_type || "Package"}</Text>
        </View>
        <View style={[s.badge, { backgroundColor: colors.brandLight }]}>
          <Text style={[s.badgeText, { color: colors.brand }]}>Voucher</Text>
        </View>
      </View>

      <View style={[s.row, { gap: 8, marginBottom: 6 }]}>
        <Ionicons name="location-outline" size={14} color={colors.textMuted} />
        <Text style={s.sub}>{voucher.destination || "—"}</Text>
      </View>
      <View style={[s.row, { gap: 8, marginBottom: 6 }]}>
        <Ionicons name="calendar-outline" size={14} color={colors.textMuted} />
        <Text style={s.sub}>{voucher.travel_date || "—"} → {voucher.return_date || "—"}</Text>
      </View>

      {voucher.hotel_stays?.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionHead}>Hotels</Text>
          {voucher.hotel_stays.filter(h => h.hotel).map((h, i) => (
            <View key={i} style={[s.row, { gap: 8, marginBottom: 4 }]}>
              <Ionicons name="bed-outline" size={13} color={colors.brand} />
              <Text style={s.body} numberOfLines={1}>{h.hotel} — {h.destination || ""} ({h.check_in} → {h.check_out})</Text>
            </View>
          ))}
        </View>
      )}

      {voucher.flights?.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionHead}>Flights</Text>
          {voucher.flights.filter(f => f.airline || f.flight_no).map((f, i) => (
            <View key={i} style={[s.row, { gap: 8, marginBottom: 4 }]}>
              <Ionicons name="airplane-outline" size={13} color={colors.brand} />
              <Text style={s.body} numberOfLines={1}>
                {f.airline} {f.flight_no} · {f.from} → {f.to} · {f.date}
              </Text>
            </View>
          ))}
        </View>
      )}

      <TouchableOpacity style={[styles.pdfBtn, { marginTop: 10 }]} onPress={openPdf}>
        <Ionicons name="document-text-outline" size={18} color="#fff" />
        <Text style={[s.btnText, { marginLeft: 8 }]}>Download Voucher PDF</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function VoucherScreen({ onLogout }) {
  const [vouchers, setVouchers] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      // Vouchers come from trips
      const data = await portal.trips();
      const trips = Array.isArray(data) ? data : (data.trips || []);
      const vs = trips.flatMap(t => t.vouchers || []);
      setVouchers(vs);
    } catch (e) {
      if (e.message === "UNAUTHORIZED") onLogout();
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(useCallback(() => { load(); }, []));

  return (
    <View style={s.screen}>
      <AppHeader title="My Vouchers" onLogout={onLogout} />
    <ScrollView
      refreshControl={<RefreshControl refreshing={loading} onRefresh={load} tintColor={colors.brand} />}
    >
      <View style={{ height: 8 }} />
      {vouchers.length === 0 && !loading ? (
        <View style={[s.center, { marginTop: 80 }]}>
          <Ionicons name="ticket-outline" size={56} color={colors.textMuted} />
          <Text style={[s.h3, { marginTop: 14, color: colors.textSub }]}>No vouchers yet</Text>
          <Text style={[s.sub, { marginTop: 6, textAlign: "center", paddingHorizontal: 32 }]}>
            Your travel vouchers will appear here once your trip is confirmed.
          </Text>
        </View>
      ) : (
        vouchers.map((v, i) => <VoucherCard key={i} voucher={v} />)
      )}
      <View style={{ height: 24 }} />
    </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 4 },
  section: { marginTop: 10 },
  sectionHead: { fontSize: 11, fontWeight: "700", color: colors.textMuted, textTransform: "uppercase", letterSpacing: 0.7, marginBottom: 6 },
  pdfBtn: {
    flexDirection: "row", alignItems: "center", justifyContent: "center",
    backgroundColor: colors.brand, borderRadius: 10, paddingVertical: 12,
  },
});
