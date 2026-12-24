import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView,
  Platform, ActivityIndicator, Alert, StyleSheet, Image,
} from "react-native";
import { colors, s } from "../theme";
import { api, setToken } from "../api";

export default function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Missing fields", "Enter your email and password.");
      return;
    }
    setLoading(true);
    try {
      const { token } = await api.login(email.trim(), password);
      await setToken(token);
      onLogin();
    } catch (e) {
      Alert.alert("Login failed", e.message || "Check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.logoBox}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoText}>S</Text>
        </View>
        <Text style={styles.appName}>Safarnaama CRM</Text>
        <Text style={styles.tagline}>Manage leads, trips & more</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Email</Text>
        <TextInput
          style={s.input}
          placeholder="you@example.com"
          placeholderTextColor={colors.textMuted}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          returnKeyType="next"
        />
        <Text style={styles.label}>Password</Text>
        <TextInput
          style={s.input}
          placeholder="Password"
          placeholderTextColor={colors.textMuted}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          returnKeyType="done"
          onSubmitEditing={login}
        />
        <TouchableOpacity
          style={[s.btn, { backgroundColor: colors.brand, marginTop: 8 }]}
          onPress={login}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={s.btnText}>Sign In</Text>
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#fff", justifyContent: "center", padding: 24 },
  logoBox: { alignItems: "center", marginBottom: 40 },
  logoCircle: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: colors.brand, alignItems: "center", justifyContent: "center",
    marginBottom: 14, shadowColor: colors.brand, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 8, elevation: 6,
  },
  logoText: { fontSize: 32, fontWeight: "800", color: "#fff" },
  appName: { fontSize: 24, fontWeight: "800", color: colors.text, marginBottom: 4 },
  tagline: { fontSize: 14, color: colors.textSub },
  form: { gap: 0 },
  label: { fontSize: 13, fontWeight: "600", color: colors.textSub, marginBottom: 6 },
});
