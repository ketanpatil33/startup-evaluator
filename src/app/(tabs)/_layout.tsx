import React from "react";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useIdeaStore } from "../../store/ideaStore";
import { useToast } from "../../components/Toast";
import { getTheme } from "../../theme/fintech";

export default function TabLayout() {
  const { isDarkMode, toggleTheme } = useIdeaStore();
  const { showToast } = useToast();
  const theme = getTheme(isDarkMode);
  const insets = useSafeAreaInsets();

  const handleThemeToggle = () => {
    toggleTheme();
    showToast(isDarkMode ? "Light mode on" : "Dark mode on", "info");
  };

  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.background,
        },
        headerShadowVisible: false,
        headerTitleStyle: {
          fontSize: 17,
          fontWeight: "700",
          color: theme.colors.text,
        },
        headerTitleAlign: "center",
        sceneStyle: {
          backgroundColor: theme.colors.background,
        },
        tabBarShowLabel: false,
        tabBarActiveTintColor: theme.colors.text,
        tabBarInactiveTintColor: theme.colors.textMuted,
        tabBarStyle: {
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 64 + insets.bottom,
          paddingTop: 10,
          paddingBottom: insets.bottom + 8,
          paddingHorizontal: 12,
          borderTopWidth: 0,
          backgroundColor: theme.colors.backgroundSecondary,
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarBackground: () => (
          <View
            style={{
              flex: 1,
              backgroundColor: theme.colors.backgroundSecondary,
              borderTopWidth: 1,
              borderTopColor: theme.colors.border,
            }}
          />
        ),
        tabBarItemStyle: {
          justifyContent: "center",
          alignItems: "center",
          paddingVertical: 0,
          paddingHorizontal: 0,
          minWidth: 0,
          flex: 1,
        },
        headerLeft: () => <View style={{ width: 44 }} />,
        headerRight: () => (
          <Pressable
            onPress={handleThemeToggle}
            style={({ pressed }) => ({
              width: 36,
              height: 36,
              borderRadius: 18,
              alignItems: "center",
              justifyContent: "center",
              marginRight: 16,
              opacity: pressed ? 0.7 : 1,
              backgroundColor: theme.colors.cardMuted,
            })}
          >
            <Ionicons
              name={isDarkMode ? "sunny-outline" : "moon-outline"}
              size={18}
              color={theme.colors.text}
            />
          </Pressable>
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Create",
          tabBarIcon: ({ focused }) => (
            <NavIcon theme={theme} focused={focused} icon={focused ? "add" : "add-outline"} label="Create" />
          ),
        }}
      />
      <Tabs.Screen
        name="browse"
        options={{
          title: "Feed",
          tabBarIcon: ({ focused }) => (
            <NavIcon theme={theme} focused={focused} icon={focused ? "flash" : "flash-outline"} label="Feed" />
          ),
        }}
      />
      <Tabs.Screen
        name="leaderboard"
        options={{
          title: "Trending",
          tabBarIcon: ({ focused }) => (
            <NavIcon theme={theme} focused={focused} icon={focused ? "bar-chart" : "bar-chart-outline"} label="Trending" />
          ),
        }}
      />
    </Tabs>
  );
}

function NavIcon({
  theme,
  focused,
  icon,
  label,
}: {
  theme: ReturnType<typeof getTheme>;
  focused: boolean;
  icon: React.ComponentProps<typeof Ionicons>["name"];
  label: string;
}) {
  return (
    <View
      style={{
        minWidth: 84,
        minHeight: 46,
        paddingHorizontal: 12,
        borderRadius: 18,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: focused ? theme.colors.accentSoft : "transparent",
      }}
    >
      <Ionicons name={icon} size={20} color={focused ? theme.colors.text : theme.colors.textMuted} />
      <Text
        style={{
          marginTop: 2,
          fontSize: 10,
          fontWeight: focused ? "700" : "600",
          color: focused ? theme.colors.text : theme.colors.textMuted,
        }}
      >
        {label}
      </Text>
    </View>
  );
}
