import React, { createContext, useContext, useState, useCallback } from "react";
import { View, Text, StyleSheet, Animated, Dimensions, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useIdeaStore } from "../store/ideaStore";
import { getTheme } from "../theme/fintech";

type ToastType = "success" | "error" | "info";

interface ToastContextType {
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [message, setMessage] = useState("");
  const [type, setType] = useState<ToastType>("info");
  const [visible, setVisible] = useState(false);
  const isDarkMode = useIdeaStore((state) => state.isDarkMode);
  const theme = getTheme(isDarkMode);

  const [translateY] = useState(() => new Animated.Value(-100));

  const showToast = useCallback((msg: string, toastType: ToastType = "info") => {
    setMessage(msg);
    setType(toastType);
    setVisible(true);

    // Slide down animation
    Animated.spring(translateY, {
      toValue: Platform.OS === "ios" ? 50 : 20,
      useNativeDriver: true,
      tension: 40,
      friction: 6,
    }).start();

    // Hide after 3 seconds
    setTimeout(() => {
      Animated.timing(translateY, {
        toValue: -120,
        duration: 250,
        useNativeDriver: true,
      }).start(() => {
        setVisible(false);
      });
    }, 2800);
  }, [translateY]);

  // Determine styles based on theme and type
  const getColors = () => {
    switch (type) {
      case "success":
        return {
          border: theme.colors.success,
          bg: theme.colors.successSoft,
          text: theme.colors.success,
          icon: "checkmark-circle",
        };
      case "error":
        return {
          border: theme.colors.danger,
          bg: theme.colors.dangerSoft,
          text: theme.colors.danger,
          icon: "alert-circle",
        };
      case "info":
      default:
        return {
          border: theme.colors.accent,
          bg: theme.colors.accentSoft,
          text: theme.colors.accent,
          icon: "information-circle",
        };
    }
  };

  const toastTheme = getColors();

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {visible && (
        <Animated.View
          style={[
            styles.toastContainer,
            {
              transform: [{ translateY }],
              backgroundColor: toastTheme.bg,
              borderColor: theme.colors.borderStrong,
              boxShadow: theme.shadows.medium,
            },
          ]}
        >
          <View style={styles.toastContent}>
            <Ionicons name={toastTheme.icon as any} size={22} color={toastTheme.border} style={styles.icon} />
            <Text style={[styles.toastText, { color: toastTheme.text }]}>{message}</Text>
          </View>
        </Animated.View>
      )}
    </ToastContext.Provider>
  );
};

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  toastContainer: {
    position: "absolute",
    top: 0,
    left: 20,
    right: 20,
    zIndex: 9999,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 18,
    borderCurve: "continuous",
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    ...Platform.select({
      web: {
        maxWidth: 500,
        alignSelf: "center",
        left: "auto",
        right: "auto",
        width: width - 40,
      },
    }),
  },
  toastContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  icon: {
    marginRight: 10,
  },
  toastText: {
    fontSize: 14,
    fontWeight: "600",
    flex: 1,
    flexWrap: "wrap",
  },
});
