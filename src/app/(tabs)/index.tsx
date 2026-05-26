import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useIdeaStore, Idea } from "../../store/ideaStore";
import { useToast } from "../../components/Toast";
import { getTheme } from "../../theme/fintech";
import { InteractiveButton, Pill, Surface } from "../../components/fintech-ui";

const LOADING_STEPS = [
  "Reading the pitch...",
  "Checking if the vibe is investable...",
  "Measuring founder confidence...",
  "Generating an unfair hot take...",
  "Finalizing the score...",
];

export default function SubmitScreen() {
  const router = useRouter();
  const { addIdea, isDarkMode } = useIdeaStore();
  const { showToast } = useToast();
  const theme = getTheme(isDarkMode);

  const [name, setName] = useState("");
  const [tagline, setTagline] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [resultIdea, setResultIdea] = useState<Idea | null>(null);

  useEffect(() => {
    if (!isSubmitting) return;
    const interval = setInterval(() => {
      setLoadingStep((prev) => (prev >= LOADING_STEPS.length - 1 ? prev : prev + 1));
    }, 900);
    return () => clearInterval(interval);
  }, [isSubmitting]);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!name.trim()) newErrors.name = "Startup name is required";
    if (!tagline.trim()) newErrors.tagline = "Tagline is required";
    if (tagline.trim().length > 60) newErrors.tagline = "Tagline must be under 60 characters";
    if (!description.trim()) newErrors.description = "Description is required";
    if (description.trim().length < 20) newErrors.description = "Provide a bit more detail (min 20 characters)";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) {
      showToast("Please fix the validation errors", "error");
      return;
    }

    setLoadingStep(0);
    setIsSubmitting(true);

    setTimeout(() => {
      try {
        const created = addIdea(name.trim(), tagline.trim(), description.trim());
        setResultIdea(created);
        setIsSubmitting(false);
        showToast("Idea successfully evaluated!", "success");
        setName("");
        setTagline("");
        setDescription("");
      } catch {
        setIsSubmitting(false);
        showToast("Something went wrong during evaluation.", "error");
      }
    }, 3800);
  };

  const handleCloseModal = () => {
    setResultIdea(null);
    router.replace("/browse");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1, backgroundColor: theme.colors.background }}
    >
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ padding: 16, paddingBottom: 110, gap: 16 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ paddingHorizontal: 4, gap: 8 }}>
          <Text selectable style={{ fontSize: 32, fontWeight: "800", color: theme.colors.text, letterSpacing: -1.2 }}>
            Pitch something people can’t ignore.
          </Text>
          <Text selectable style={{ fontSize: 15, lineHeight: 22, color: theme.colors.textMuted }}>
            Write your startup like a great post: short hook, clear idea, strong energy.
          </Text>
        </View>

        <Surface theme={theme} elevated style={{ padding: 0, overflow: "hidden" }}>
          <View style={{ padding: 16, alignItems: "center", justifyContent: "center", gap: 18 }}>
            <View
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                backgroundColor: theme.colors.cardMuted,
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 8,
              }}
            >
              <Ionicons name="sparkles" size={22} color={theme.colors.text} />
            </View>

            <View style={{ width: "100%", gap: 14, alignItems: "center" }}>
              <Field
                theme={theme}
                value={name}
                onChangeText={(val) => {
                  setName(val);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
                }}
                placeholder="Startup name"
                error={errors.name}
                isDarkMode={isDarkMode}
                headline
                inputStyle={{ textAlign: "center" }}
              />
              <Field
                theme={theme}
                value={tagline}
                onChangeText={(val) => {
                  setTagline(val);
                  if (errors.tagline) setErrors((prev) => ({ ...prev, tagline: "" }));
                }}
                placeholder="One-line hook"
                error={errors.tagline}
                isDarkMode={isDarkMode}
                maxLength={60}
                inputStyle={{ textAlign: "center" }}
              />
              <Field
                theme={theme}
                value={description}
                onChangeText={(val) => {
                  setDescription(val);
                  if (errors.description) setErrors((prev) => ({ ...prev, description: "" }));
                }}
                placeholder="Describe what it does, who it is for, and why it wins."
                error={errors.description}
                isDarkMode={isDarkMode}
                multiline
                numberOfLines={7}
                inputStyle={{ minHeight: 140, textAlignVertical: "top", textAlign: "center" }}
              />
              <View style={{ gap: 12 }}>
                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                  <View style={{ flexDirection: "row", gap: 8, flexWrap: "wrap" }}>
                    <Pill theme={theme} label="AI scored" tone="neutral" />
                    <Pill theme={theme} label={`${tagline.length}/60`} tone="neutral" />
                  </View>
                </View>
                <InteractiveButton
                  theme={theme}
                  label="Post Idea"
                  icon={<Ionicons name="arrow-up" size={16} color={theme.colors.white} />}
                  onPress={handleSubmit}
                  variant="primary"
                  fullWidth
                />
              </View>
            </View>
          </View>
        </Surface>

        <Surface theme={theme}>
          <View style={{ gap: 10 }}>
            <Text selectable style={{ color: theme.colors.text, fontSize: 16, fontWeight: "700" }}>
              What makes a good post here?
            </Text>
            <Text selectable style={{ color: theme.colors.textMuted, fontSize: 14, lineHeight: 21 }}>
              A clean startup name, a memorable tagline, and a description that sounds specific, ambitious, and share-worthy.
            </Text>
          </View>
        </Surface>
      </ScrollView>

      <Modal visible={isSubmitting} transparent animationType="fade">
        <View style={{ flex: 1, backgroundColor: theme.colors.overlay, justifyContent: "center", padding: 24 }}>
          <Surface theme={theme} elevated>
            <View style={{ gap: 18, alignItems: "center" }}>
              <ActivityIndicator size="large" color={theme.colors.text} />
              <Text selectable style={{ color: theme.colors.text, fontSize: 18, fontWeight: "700" }}>
                Evaluating idea
              </Text>
              <Text selectable style={{ color: theme.colors.textMuted, fontSize: 14, textAlign: "center" }}>
                {LOADING_STEPS[loadingStep]}
              </Text>
            </View>
          </Surface>
        </View>
      </Modal>

      <Modal visible={resultIdea !== null} transparent animationType="slide">
        {resultIdea ? (
          <View style={{ flex: 1, backgroundColor: theme.colors.overlay, justifyContent: "flex-end" }}>
            <Surface
              theme={theme}
              elevated
              style={{
                borderBottomLeftRadius: 0,
                borderBottomRightRadius: 0,
                paddingBottom: 38,
                paddingTop: 22,
              }}
            >
              <View style={{ alignItems: "center", marginBottom: 20 }}>
                <View style={{ width: 42, height: 4, borderRadius: 4, backgroundColor: theme.colors.borderStrong }} />
              </View>
              <View style={{ gap: 14 }}>
                <Text selectable style={{ color: theme.colors.text, fontSize: 24, fontWeight: "800", letterSpacing: -0.8 }}>
                  {resultIdea.name}
                </Text>
                <Text selectable style={{ color: theme.colors.textMuted, fontSize: 15 }}>{resultIdea.tagline}</Text>
                <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
                  <Pill theme={theme} label={`${resultIdea.score}/100`} tone={getScoreTone(resultIdea.score)} />
                  <Pill theme={theme} label={resultIdea.badge} tone="neutral" />
                </View>
                <Text selectable style={{ color: theme.colors.text, fontSize: 18, fontWeight: "700" }}>
                  {resultIdea.verdict}
                </Text>
                <Text selectable style={{ color: theme.colors.textSoft, fontSize: 15, lineHeight: 22 }}>
                  &ldquo;{resultIdea.critique}&rdquo;
                </Text>
                <InteractiveButton
                  theme={theme}
                  label="See in Feed"
                  onPress={handleCloseModal}
                  variant="primary"
                  fullWidth
                />
              </View>
            </Surface>
          </View>
        ) : null}
      </Modal>
    </KeyboardAvoidingView>
  );
}

function Field({
  theme,
  error,
  isDarkMode,
  headline,
  inputStyle,
  ...props
}: React.ComponentProps<typeof TextInput> & {
  theme: ReturnType<typeof getTheme>;
  error?: string;
  isDarkMode: boolean;
  headline?: boolean;
  inputStyle?: object;
}) {
  return (
    <View style={{ gap: 8 }}>
      <TextInput
        placeholderTextColor={isDarkMode ? "#6B7280" : "#A1A1AA"}
        style={[
          {
            borderBottomWidth: props.multiline ? 0 : 1,
            borderBottomColor: error ? theme.colors.danger : theme.colors.border,
            paddingBottom: props.multiline ? 0 : 12,
            color: theme.colors.text,
            fontSize: headline ? 22 : 15,
            fontWeight: headline ? "700" : "500",
            lineHeight: headline ? 28 : 22,
            minHeight: props.multiline ? 120 : 0,
          },
          inputStyle,
        ]}
        {...props}
      />
      {error ? <Text selectable style={{ color: theme.colors.danger, fontSize: 12 }}>{error}</Text> : null}
    </View>
  );
}

function getScoreTone(score: number): "success" | "warning" | "danger" {
  if (score < 40) return "danger";
  if (score < 75) return "warning";
  return "success";
}
