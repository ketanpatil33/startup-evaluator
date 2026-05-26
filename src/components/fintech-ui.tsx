import React from "react";
import { Pressable, Text, TextProps, View, ViewProps } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import { FintechTheme } from "../theme/fintech";

type SurfaceProps = ViewProps & {
  theme: FintechTheme;
  elevated?: boolean;
  padded?: boolean;
};

export function Surface({
  theme,
  elevated = false,
  padded = true,
  style,
  children,
  ...rest
}: SurfaceProps) {
  return (
    <View
      style={[
        {
          backgroundColor: elevated ? theme.colors.cardElevated : theme.colors.card,
          borderRadius: theme.radius.lg,
          borderCurve: "continuous",
          borderWidth: 1,
          borderColor: theme.colors.border,
          padding: padded ? theme.spacing.lg : 0,
          boxShadow: elevated ? theme.shadows.medium : theme.shadows.soft,
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}

type GradientSurfaceProps = ViewProps & {
  theme: FintechTheme;
  colors: readonly [string, string];
};

export function GradientSurface({
  theme,
  colors,
  style,
  children,
  ...rest
}: GradientSurfaceProps) {
  return (
    <LinearGradient
      colors={colors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[
        {
          borderRadius: theme.radius.lg,
          borderCurve: "continuous",
          borderWidth: 1,
          borderColor: theme.colors.border,
          boxShadow: theme.shadows.medium,
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </LinearGradient>
  );
}

type PillProps = ViewProps & {
  theme: FintechTheme;
  label: string;
  tone?: "accent" | "success" | "warning" | "danger" | "neutral";
};

export function Pill({ theme, label, tone = "neutral", style, ...rest }: PillProps) {
  const toneStyles = {
    accent: { backgroundColor: theme.colors.accentSoft, color: theme.colors.accent },
    success: { backgroundColor: theme.colors.successSoft, color: theme.colors.success },
    warning: { backgroundColor: theme.colors.warningSoft, color: theme.colors.warning },
    danger: { backgroundColor: theme.colors.dangerSoft, color: theme.colors.danger },
    neutral: { backgroundColor: theme.colors.cardMuted, color: theme.colors.textSoft },
  }[tone];

  return (
    <View
      style={[
        {
          alignSelf: "flex-start",
          paddingHorizontal: 12,
          paddingVertical: 7,
          borderRadius: theme.radius.pill,
          borderCurve: "continuous",
          backgroundColor: toneStyles.backgroundColor,
        },
        style,
      ]}
      {...rest}
    >
      <Text
        selectable
        style={{
          ...theme.typography.label,
          color: toneStyles.color,
        }}
      >
        {label}
      </Text>
    </View>
  );
}

type SectionHeadingProps = {
  theme: FintechTheme;
  eyebrow: string;
  title: string;
  caption?: string;
};

export function SectionHeading({ theme, eyebrow, title, caption }: SectionHeadingProps) {
  return (
    <View style={{ gap: 6 }}>
      <Text selectable style={[theme.typography.eyebrow, { color: theme.colors.textMuted }]}>
        {eyebrow}
      </Text>
      <Text selectable style={[theme.typography.title, { color: theme.colors.text }]}>
        {title}
      </Text>
      {caption ? (
        <Text selectable style={[theme.typography.body, { color: theme.colors.textMuted }]}>
          {caption}
        </Text>
      ) : null}
    </View>
  );
}

export function StatText({
  theme,
  style,
  children,
  ...rest
}: TextProps & { theme: FintechTheme }) {
  return (
    <Text
      selectable
      style={[theme.typography.metric, { color: theme.colors.text }, style]}
      {...rest}
    >
      {children}
    </Text>
  );
}

type InteractiveButtonProps = {
  theme: FintechTheme;
  label: string;
  icon?: React.ReactNode;
  onPress: () => void;
  variant?: "primary" | "secondary" | "ghost";
  fullWidth?: boolean;
};

export function InteractiveButton({
  theme,
  label,
  icon,
  onPress,
  variant = "secondary",
  fullWidth = false,
}: InteractiveButtonProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const buttonStyles = {
    primary: {
      textColor: theme.colors.white,
    },
    secondary: {
      backgroundColor: theme.colors.cardMuted,
      borderColor: theme.colors.border,
      textColor: theme.colors.text,
    },
    ghost: {
      backgroundColor: theme.colors.accentSoft,
      borderColor: "transparent",
      textColor: theme.colors.accent,
    },
  }[variant];

  return (
    <Animated.View style={[animatedStyle, fullWidth ? { width: "100%" } : null]}>
      {variant === "primary" ? (
        <LinearGradient
          colors={theme.gradients.accent}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            borderRadius: theme.radius.md,
            borderCurve: "continuous",
            padding: 1,
          }}
        >
          <Pressable
            onPress={onPress}
            onPressIn={() => {
              scale.value = withSpring(0.97, { damping: 14, stiffness: 220 });
            }}
            onPressOut={() => {
              scale.value = withSpring(1, { damping: 12, stiffness: 220 });
            }}
            style={({ pressed }) => ({
              minHeight: 52,
              width: fullWidth ? "100%" : undefined,
              paddingHorizontal: 16,
              paddingVertical: 12,
              borderRadius: theme.radius.md - 1,
              borderCurve: "continuous",
              backgroundColor: "transparent",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              opacity: pressed ? 0.96 : 1,
            })}
          >
            {icon}
            <Text
              style={{
                color: buttonStyles.textColor,
                fontSize: 14,
                fontWeight: "800",
                letterSpacing: 0.2,
              }}
            >
              {label}
            </Text>
          </Pressable>
        </LinearGradient>
      ) : (
        <Pressable
          onPress={onPress}
          onPressIn={() => {
            scale.value = withSpring(0.97, { damping: 14, stiffness: 220 });
          }}
          onPressOut={() => {
            scale.value = withSpring(1, { damping: 12, stiffness: 220 });
          }}
          style={({ pressed }) => ({
            minHeight: 52,
            width: fullWidth ? "100%" : undefined,
            paddingHorizontal: 16,
            paddingVertical: 12,
            borderRadius: theme.radius.md,
            borderCurve: "continuous",
            borderWidth: 1,
            borderColor: buttonStyles.borderColor,
            backgroundColor: buttonStyles.backgroundColor,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            opacity: pressed ? 0.96 : 1,
            boxShadow: theme.shadows.soft,
          })}
        >
          {icon}
          <Text
            style={{
              color: buttonStyles.textColor,
              fontSize: 14,
              fontWeight: "800",
              letterSpacing: 0.2,
            }}
          >
            {label}
          </Text>
        </Pressable>
      )}
    </Animated.View>
  );
}
