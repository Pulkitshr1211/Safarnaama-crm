import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator, StatusBar, StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import { getToken, clearToken } from "./src/api";
import { colors } from "./src/theme";
import LoginScreen from "./src/screens/LoginScreen";
import TripScreen from "./src/screens/TripScreen";
import VoucherScreen from "./src/screens/VoucherScreen";
import InvoiceScreen from "./src/screens/InvoiceScreen";
import SupportScreen from "./src/screens/SupportScreen";

const Tab = createBottomTabNavigator();

// Exported so screens can import and use it
export function AppHeader({ title, onLogout }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
      <View style={styles.headerLeft}>
        <View style={styles.logoCircle}>
          <Ionicons name="airplane" size={14} color="#fff" />
        </View>
        <View>
          <Text style={styles.appName}>OnSafar</Text>
          {title ? <Text style={styles.tabTitle}>{title}</Text> : null}
        </View>
      </View>
      <TouchableOpacity onPress={onLogout} style={styles.logoutBtn} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
        <Ionicons name="log-out-outline" size={22} color={colors.textSub} />
      </TouchableOpacity>
    </View>
  );
}

function MainTabs({ onLogout }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          const icons = {
            "My Trip": focused ? "airplane" : "airplane-outline",
            Vouchers: focused ? "ticket" : "ticket-outline",
            Invoices: focused ? "receipt" : "receipt-outline",
            Support: focused ? "chatbubbles" : "chatbubbles-outline",
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.brand,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          borderTopColor: colors.border,
          backgroundColor: "#fff",
          height: 60,
          paddingBottom: 6,
          paddingTop: 4,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
        headerShown: false,
      })}
    >
      <Tab.Screen name="My Trip">
        {() => <TripScreen onLogout={onLogout} />}
      </Tab.Screen>
      <Tab.Screen name="Vouchers">
        {() => <VoucherScreen onLogout={onLogout} />}
      </Tab.Screen>
      <Tab.Screen name="Invoices">
        {() => <InvoiceScreen onLogout={onLogout} />}
      </Tab.Screen>
      <Tab.Screen name="Support">
        {() => <SupportScreen onLogout={onLogout} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    getToken().then(t => {
      setLoggedIn(!!t);
      setChecking(false);
    });
  }, []);

  const logout = async () => {
    await clearToken();
    setLoggedIn(false);
  };

  if (checking) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#fff" }}>
        <ActivityIndicator size="large" color={colors.brand} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand} />
      <NavigationContainer>
        {loggedIn ? (
          <MainTabs onLogout={logout} />
        ) : (
          <LoginScreen onLogin={() => setLoggedIn(true)} />
        )}
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    backgroundColor: "#fff", paddingHorizontal: 16, paddingBottom: 12,
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  headerLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  logoCircle: {
    width: 34, height: 34, borderRadius: 17, backgroundColor: colors.brand,
    alignItems: "center", justifyContent: "center",
  },
  appName: { fontSize: 16, fontWeight: "800", color: colors.brand, lineHeight: 20 },
  tabTitle: { fontSize: 11, color: colors.textMuted, fontWeight: "500" },
  logoutBtn: { padding: 6 },
});
