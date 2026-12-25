import React, { useState, useEffect } from "react";
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ActivityIndicator, Alert, StatusBar, KeyboardAvoidingView,
  Platform, ScrollView,
} from "react-native";
import { WebView } from "react-native-webview";
import * as SecureStore from "expo-secure-store";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";

const API = "https://safarnaama-crm-production.up.railway.app";
const PORTAL_URL = "https://safarnaamaholidays.com";

function LoginScreen({ onLogin }) {
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const insets = useSafeAreaInsets();

  const submit = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Error", "Please enter email and password");
      return;
    }
    if (mode === "register" && !name.trim()) {
      Alert.alert("Error", "Please enter your name");
      return;
    }
    setLoading(true);
    try {
      const body = mode === "login"
        ? { email: email.trim().toLowerCase(), password }
        : { name: name.trim(), email: email.trim().toLowerCase(), phone: phone.trim(), password };
      const res = await fetch(`${API}/api/portal/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) {
        Alert.alert(
          mode === "login" ? "Login Failed" : "Registration Failed",
          data.error || "Something went wrong"
        );
        return;
      }
      await SecureStore.setItemAsync("sfn_portal_token", data.token);
      await SecureStore.setItemAsync("sfn_portal_user", JSON.stringify(data.customer));
      onLogin(data.token, data.customer);
    } catch {
      Alert.alert("Connection Error", "Could not reach server. Check your internet connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#0f4c75" }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={[
          s.loginScroll,
          { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <StatusBar barStyle="light-content" backgroundColor="#0f4c75" />
        <View style={s.logoBox}>
          <Text style={s.logoEmoji}>🌍</Text>
          <Text style={s.appName}>OnSafar</Text>
          <Text style={s.tagline}>Your travel companion</Text>
        </View>
        <View style={s.card}>
          <View style={s.tabRow}>
            <TouchableOpacity
              style={[s.tab, mode === "login" && s.tabActive]}
              onPress={() => setMode("login")}
            >
              <Text style={[s.tabText, mode === "login" && s.tabTextActive]}>Sign In</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[s.tab, mode === "register" && s.tabActive]}
              onPress={() => setMode("register")}
            >
              <Text style={[s.tabText, mode === "register" && s.tabTextActive]}>Register</Text>
            </TouchableOpacity>
          </View>
          {mode === "register" && (
            <>
              <TextInput
                style={s.input}
                placeholder="Full name"
                placeholderTextColor="#94a3b8"
                value={name}
                onChangeText={setName}
                autoComplete="name"
              />
              <TextInput
                style={s.input}
                placeholder="Phone number"
                placeholderTextColor="#94a3b8"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />
            </>
          )}
          <TextInput
            style={s.input}
            placeholder="Email address"
            placeholderTextColor="#94a3b8"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            autoComplete="email"
          />
          <TextInput
            style={s.input}
            placeholder="Password"
            placeholderTextColor="#94a3b8"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          <TouchableOpacity style={s.btn} onPress={submit} disabled={loading}>
            {loading
              ? <ActivityIndicator color="#fff" />
              : <Text style={s.btnText}>{mode === "login" ? "Sign In" : "Create Account"}</Text>
            }
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function PortalView({ token, customer, onLogout }) {
  const insets = useSafeAreaInsets();
  // Use the existing auto_login URL mechanism to log the user into the portal
  const portalUrl = `${PORTAL_URL}?auto_login=${encodeURIComponent(token)}&goto=my-trip`;

  return (
    <View style={{ flex: 1, backgroundColor: "#0f4c75" }}>
      <View style={[s.header, { paddingTop: insets.top }]}>
        <View>
          <Text style={s.headerTitle}>🌍 OnSafar</Text>
          {customer?.name && (
            <Text style={s.headerSub}>Hi, {customer.name.split(" ")[0]}</Text>
          )}
        </View>
        <TouchableOpacity onPress={onLogout} style={s.logoutBtn}>
          <Text style={s.logoutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
      <WebView
        source={{ uri: portalUrl }}
        style={{ flex: 1 }}
        startInLoadingState
        renderLoading={() => (
          <View style={s.loader}>
            <ActivityIndicator size="large" color="#0f4c75" />
            <Text style={s.loaderText}>Loading your trips…</Text>
          </View>
        )}
      />
    </View>
  );
}

export default function App() {
  const [token, setToken] = useState(null);
  const [customer, setCustomer] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    Promise.all([
      SecureStore.getItemAsync("sfn_portal_token"),
      SecureStore.getItemAsync("sfn_portal_user"),
    ])
      .then(([tok, usr]) => {
        if (tok) {
          setToken(tok);
          try { setCustomer(JSON.parse(usr)); } catch {}
        }
      })
      .finally(() => setChecking(false));
  }, []);

  const handleLogin = (tok, cust) => { setToken(tok); setCustomer(cust); };
  const handleLogout = async () => {
    await SecureStore.deleteItemAsync("sfn_portal_token");
    await SecureStore.deleteItemAsync("sfn_portal_user");
    setToken(null);
    setCustomer(null);
  };

  if (checking) {
    return (
      <SafeAreaProvider>
        <View style={[s.splash, { backgroundColor: "#0f4c75" }]}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      {token
        ? <PortalView token={token} customer={customer} onLogout={handleLogout} />
        : <LoginScreen onLogin={handleLogin} />
      }
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({
  splash: { flex: 1, justifyContent: "center", alignItems: "center" },
  loginScroll: { flexGrow: 1 },
  logoBox: { alignItems: "center", paddingVertical: 40, paddingHorizontal: 24 },
  logoEmoji: { fontSize: 60, marginBottom: 10 },
  appName: { fontSize: 30, fontWeight: "800", color: "#fff", letterSpacing: 1 },
  tagline: { fontSize: 14, color: "#7ec8e3", marginTop: 6 },
  card: {
    backgroundColor: "#fff", borderRadius: 20, marginHorizontal: 20,
    padding: 24, elevation: 12, shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.15, shadowRadius: 12,
  },
  tabRow: {
    flexDirection: "row", backgroundColor: "#f1f5f9", borderRadius: 10,
    padding: 4, marginBottom: 20,
  },
  tab: { flex: 1, paddingVertical: 10, alignItems: "center", borderRadius: 8 },
  tabActive: { backgroundColor: "#fff", elevation: 2 },
  tabText: { fontSize: 15, color: "#64748b", fontWeight: "500" },
  tabTextActive: { color: "#0f4c75", fontWeight: "700" },
  input: {
    borderWidth: 1, borderColor: "#e2e8f0", borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 13, fontSize: 15,
    color: "#1a202c", marginBottom: 14, backgroundColor: "#f8fafc",
  },
  btn: {
    backgroundColor: "#0f4c75", borderRadius: 10, paddingVertical: 15,
    alignItems: "center", elevation: 3, marginTop: 4,
  },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  header: {
    backgroundColor: "#0f4c75", flexDirection: "row",
    alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: 16, paddingBottom: 12,
  },
  headerTitle: { color: "#fff", fontSize: 20, fontWeight: "800" },
  headerSub: { color: "#7ec8e3", fontSize: 12, marginTop: 2 },
  logoutBtn: {
    paddingVertical: 6, paddingHorizontal: 12,
    backgroundColor: "rgba(255,255,255,0.15)", borderRadius: 8,
  },
  logoutText: { color: "#fff", fontSize: 14, fontWeight: "500" },
  loader: {
    position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
    justifyContent: "center", alignItems: "center", backgroundColor: "#f8fafc",
  },
  loaderText: { marginTop: 12, color: "#64748b", fontSize: 14 },
});
