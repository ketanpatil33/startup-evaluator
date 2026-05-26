import React, { useEffect } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View, ActivityIndicator, Text } from "react-native";
import { useIdeaStore } from "../store/ideaStore";
import { ToastProvider } from "../components/Toast";
import { getTheme } from "../theme/fintech";

export default function RootLayout() {
  const { loadState, isLoaded, isDarkMode } = useIdeaStore();
  const theme = getTheme(isDarkMode);

  useEffect(() => {
    loadState();
  }, [loadState]);

  if (!isLoaded) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          gap: 18,
          padding: 24,
          backgroundColor: theme.colors.background,
        }}
      >
        <View
          style={{
            width: 88,
            height: 88,
            borderRadius: 28,
            borderCurve: "continuous",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: theme.colors.cardElevated,
            borderWidth: 1,
            borderColor: theme.colors.border,
            boxShadow: theme.shadows.medium,
          }}
        >
          <ActivityIndicator size="large" color={theme.colors.accent} />
        </View>
        <View style={{ alignItems: "center", gap: 6 }}>
          <Text
            selectable
            style={[theme.typography.cardTitle, { color: theme.colors.text }]}
          >
            Preparing your deal room
          </Text>
          <Text
            selectable
            style={[theme.typography.body, { color: theme.colors.textMuted, textAlign: "center" }]}
          >
            Syncing saved ideas and restoring your workspace.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <ToastProvider>
      <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
        <StatusBar style={isDarkMode ? "light" : "dark"} />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
        </Stack>
      </View>
    </ToastProvider>
  );
}
