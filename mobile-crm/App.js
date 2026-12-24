import React, { useState, useEffect } from "react";
import { View, ActivityIndicator, StatusBar } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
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

function LeadsNavigator({ onLogout }) {
  return (
    <LeadsStack.Navigator screenOptions={{ headerTintColor: colors.brand, headerBackTitle: "Back" }}>
      <LeadsStack.Screen name="LeadsList" options={{ headerShown: false }}>
        {props => <LeadsScreen {...props} onLogout={onLogout} />}
      </LeadsStack.Screen>
      <LeadsStack.Screen
        name="LeadDetail"
        component={LeadDetailScreen}
        options={({ route }) => ({ title: route.params?.lead?.name || "Lead Detail" })}
      />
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
          paddingBottom: 4,
          height: 60,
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
        {loggedIn ? (
          <MainTabs onLogout={logout} />
        ) : (
          <LoginScreen onLogin={() => setLoggedIn(true)} />
        )}
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
