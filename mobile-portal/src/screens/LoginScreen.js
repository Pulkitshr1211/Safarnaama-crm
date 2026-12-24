import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView,
  Platform, ActivityIndicator, Alert, StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, s } from "../theme";
import { portal, setToken } from "../api";

export default function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    if (!email.trim()) { Alert.alert("Required", "Enter your email or phone."); return; }
    setLoading(true);
    try {
      const { token } = await portal.login(email.trim(), password);
      await setToken(token);
      onLogin();
    } catch (e) {
      Alert.alert("Login failed", "Please check your credentials and try again.");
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
        <View style={styles.plane}>
          <Ionicons name="airplane" size={36} color="#fff" />
        </View>
        <Text style={styles.appName}>OnSafar</Text>
        <Text style={styles.tagline}>Your travel companion</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Email / Phone</Text>
        <TextInput
          style={s.input}
          placeholder="Enter your email or phone"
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
        <Text style={styles.hint}>
          Your login credentials are shared by your travel agent.
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#fff", justifyContent: "center", padding: 24 },
  logoBox: { alignItems: "center", marginBottom: 44 },
  plane: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: colors.brand,
    alignItems: "center", justifyContent: "center", marginBottom: 16,
    shadowColor: colors.brand, shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35, shadowRadius: 10, elevation: 8,
  },
  appName: { fontSize: 30, fontWeight: "800", color: colors.text, letterSpacing: -0.5 },
  tagline: { fontSize: 15, color: colors.textSub, marginTop: 4 },
  form: {},
  label: { fontSize: 13, fontWeight: "600", color: colors.textSub, marginBottom: 6 },
  hint: { fontSize: 12, color: colors.textMuted, textAlign: "center", marginTop: 16, lineHeight: 18 },
});
