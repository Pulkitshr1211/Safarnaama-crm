import React, { useState, useEffect } from "react";
import { View, ActivityIndicator, StatusBar } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import { getToken, clearToken } from "./src/api";
import { colors } from "./src/theme";
import LoginScreen from "./src/screens/LoginScreen";
import TripScreen from "./src/screens/TripScreen";
import VoucherScreen from "./src/screens/VoucherScreen";
import InvoiceScreen from "./src/screens/InvoiceScreen";
import SupportScreen from "./src/screens/SupportScreen";

const Tab = createBottomTabNavigator();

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
          paddingBottom: 4,
          height: 60,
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
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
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
