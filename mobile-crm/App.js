import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator, StatusBar, StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import { getToken, clearToken } from "./src/api";
import { colors } from "./src/theme";
import LoginScreen from "./src/screens/LoginScreen";
import DashboardScreen from "./src/screens/DashboardScreen";
import LeadsScreen from "./src/screens/LeadsScreen";
import LeadDetailScreen from "./src/screens/LeadDetailScreen";
import TripsScreen from "./src/screens/TripsScreen";
import TicketsScreen from "./src/screens/TicketsScreen";
import InvoicesScreen from "./src/screens/InvoicesScreen";

const Tab = createBottomTabNavigator();
const LeadsStack = createNativeStackNavigator();

export function AppHeader({ title, onLogout, showBack, onBack }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
      <View style={styles.headerLeft}>
        {showBack ? (
          <TouchableOpacity onPress={onBack} style={styles.backBtn} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Ionicons name="arrow-back" size={22} color={colors.brand} />
          </TouchableOpacity>
        ) : (
          <View style={styles.logoCircle}>
            <Text style={styles.logoLetter}>S</Text>
          </View>
        )}
        <View>
          <Text style={styles.appName}>Safarnaama CRM</Text>
          {title ? <Text style={styles.tabTitle}>{title}</Text> : null}
        </View>
      </View>
      {onLogout && (
        <TouchableOpacity onPress={onLogout} style={styles.logoutBtn} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Ionicons name="log-out-outline" size={22} color={colors.textSub} />
        </TouchableOpacity>
      )}
    </View>
  );
}

function LeadsNavigator({ onLogout }) {
  return (
    <LeadsStack.Navigator screenOptions={{ headerShown: false }}>
      <LeadsStack.Screen name="LeadsList">
        {props => <LeadsScreen {...props} onLogout={onLogout} />}
      </LeadsStack.Screen>
      <LeadsStack.Screen name="LeadDetail" component={LeadDetailScreen} />
    </LeadsStack.Navigator>
  );
}

function MainTabs({ onLogout }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          const icons = {
            Dashboard: focused ? "grid" : "grid-outline",
            Leads: focused ? "people" : "people-outline",
            Trips: focused ? "airplane" : "airplane-outline",
            Tickets: focused ? "chatbubbles" : "chatbubbles-outline",
            Invoices: focused ? "receipt" : "receipt-outline",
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
      <Tab.Screen name="Dashboard">
        {() => <DashboardScreen onLogout={onLogout} />}
      </Tab.Screen>
      <Tab.Screen name="Leads">
        {props => <LeadsNavigator {...props} onLogout={onLogout} />}
      </Tab.Screen>
      <Tab.Screen name="Trips">
        {() => <TripsScreen onLogout={onLogout} />}
      </Tab.Screen>
      <Tab.Screen name="Tickets">
        {() => <TicketsScreen onLogout={onLogout} />}
      </Tab.Screen>
      <Tab.Screen name="Invoices">
        {() => <InvoicesScreen onLogout={onLogout} />}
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
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <NavigationContainer>
        {loggedIn ? <MainTabs onLogout={logout} /> : <LoginScreen onLogin={() => setLoggedIn(true)} />}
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
  logoLetter: { fontSize: 16, fontWeight: "800", color: "#fff" },
  appName: { fontSize: 15, fontWeight: "800", color: colors.brand, lineHeight: 20 },
  tabTitle: { fontSize: 11, color: colors.textMuted, fontWeight: "500" },
  backBtn: { padding: 4, marginRight: 2 },
  logoutBtn: { padding: 6 },
});
