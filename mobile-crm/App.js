import React, { useState, useEffect } from "react";
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ActivityIndicator, Alert, StatusBar, Platform,
} from "react-native";
import { WebView } from "react-native-webview";
import * as SecureStore from "expo-secure-store";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";

const API = "https://safarnaama-crm-production.up.railway.app";

function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const insets = useSafeAreaInsets();

  const login = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Error", "Please enter email and password");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
      });
      const data = await res.json();
      if (!res.ok) {
        Alert.alert("Login Failed", data.error || "Invalid credentials");
        return;
      }
      await SecureStore.setItemAsync("sfn_crm_token", data.token);
      onLogin(data.token);
    } catch {
      Alert.alert("Connection Error", "Could not reach server. Check your internet connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[s.loginScreen, { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24 }]}>
      <StatusBar barStyle="light-content" backgroundColor="#1a3c5e" />
      <View style={s.logoBox}>
        <Text style={s.logoEmoji}>✈</Text>
        <Text style={s.appName}>Safarnaama CRM</Text>
        <Text style={s.tagline}>Agent Portal</Text>
      </View>
      <View style={s.card}>
        <Text style={s.cardTitle}>Sign In</Text>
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
        <TouchableOpacity style={s.btn} onPress={login} disabled={loading}>
          {loading
            ? <ActivityIndicator color="#fff" />
            : <Text style={s.btnText}>Sign In</Text>
          }
        </TouchableOpacity>
      </View>
    </View>
  );
}

function CRMView({ token, onLogout }) {
  const insets = useSafeAreaInsets();

  // Inject token into localStorage before the CRM SPA boots
  const injectedJS = `
    (function(){
      try { localStorage.setItem('sfn_auth_token', ${JSON.stringify(token)}); } catch(e) {}
    })();
    true;
  `;

  return (
    <View style={{ flex: 1, backgroundColor: "#1a3c5e" }}>
      <View style={[s.header, { paddingTop: insets.top }]}>
        <Text style={s.headerTitle}>✈ Safarnaama CRM</Text>
        <TouchableOpacity onPress={onLogout} style={s.logoutBtn}>
          <Text style={s.logoutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
      <WebView
        source={{ uri: API }}
        injectedJavaScriptBeforeContentLoaded={injectedJS}
        style={{ flex: 1 }}
        startInLoadingState
        renderLoading={() => (
          <View style={s.loader}>
            <ActivityIndicator size="large" color="#2563eb" />
            <Text style={s.loaderText}>Loading CRM…</Text>
          </View>
        )}
      />
    </View>
  );
}

export default function App() {
  const [token, setToken] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    SecureStore.getItemAsync("sfn_crm_token")
      .then(t => { if (t) setToken(t); })
      .finally(() => setChecking(false));
  }, []);

  const handleLogout = async () => {
    await SecureStore.deleteItemAsync("sfn_crm_token");
    setToken(null);
  };

  if (checking) {
    return (
      <SafeAreaProvider>
        <View style={s.splash}>
          <ActivityIndicator size="large" color="#2563eb" />
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      {token
        ? <CRMView token={token} onLogout={handleLogout} />
        : <LoginScreen onLogin={setToken} />
      }
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({
  splash: { flex: 1, backgroundColor: "#f8fafc", justifyContent: "center", alignItems: "center" },
  loginScreen: { flex: 1, backgroundColor: "#1a3c5e" },
  logoBox: { alignItems: "center", paddingVertical: 36 },
  logoEmoji: { fontSize: 60, marginBottom: 10 },
  appName: { fontSize: 26, fontWeight: "700", color: "#fff", letterSpacing: 0.5 },
  tagline: { fontSize: 14, color: "#93c5fd", marginTop: 6 },
  card: {
    backgroundColor: "#fff", borderRadius: 20, marginHorizontal: 24,
    padding: 24, elevation: 10, shadowColor: "#000", shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15, shadowRadius: 10,
  },
  cardTitle: { fontSize: 20, fontWeight: "700", color: "#1e3a5f", marginBottom: 20 },
  input: {
    borderWidth: 1, borderColor: "#e2e8f0", borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 13, fontSize: 15,
    color: "#1a202c", marginBottom: 14, backgroundColor: "#f8fafc",
  },
  btn: {
    backgroundColor: "#2563eb", borderRadius: 10, paddingVertical: 15,
    alignItems: "center", elevation: 3, marginTop: 4,
  },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  header: {
    backgroundColor: "#1a3c5e", flexDirection: "row",
    alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: 16, paddingBottom: 12,
  },
  headerTitle: { color: "#fff", fontSize: 17, fontWeight: "700" },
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
