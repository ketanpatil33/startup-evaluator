import React, { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useIdeaStore } from "../../store/ideaStore";
import { getTheme } from "../../theme/fintech";
import { GradientSurface, Pill, Surface } from "../../components/fintech-ui";

const medals = ["🥇", "🥈", "🥉"];

export default function LeaderboardScreen() {
  const { ideas, isDarkMode } = useIdeaStore();
  const [rankingMetric, setRankingMetric] = useState<"votes" | "rating">("votes");
  const theme = getTheme(isDarkMode);

  const sortedIdeas = [...ideas]
    .sort((a, b) => {
      if (rankingMetric === "votes") {
        if (b.votes === a.votes) return b.score - a.score;
        return b.votes - a.votes;
      }
      if (b.score === a.score) return b.votes - a.votes;
      return b.score - a.score;
    })
    .slice(0, 5);

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
      style={{ flex: 1, backgroundColor: theme.colors.background }}
      contentContainerStyle={{ padding: 16, paddingBottom: 120, gap: 16 }}
    >
      <View style={{ gap: 8 }}>
        <Text selectable style={{ color: theme.colors.text, fontSize: 32, fontWeight: "800", letterSpacing: -1.2 }}>
          Leaderboard
        </Text>
        <Text selectable style={{ color: theme.colors.textMuted, fontSize: 15, lineHeight: 22 }}>
          The most celebrated ideas are surfacing here with badges, momentum, and premium visuals.
        </Text>
      </View>

      <View style={{ flexDirection: "row", gap: 10 }}>
        <MetricToggle
          label="Most liked"
          icon="heart"
          active={rankingMetric === "votes"}
          onPress={() => setRankingMetric("votes")}
          theme={theme}
        />
        <MetricToggle
          label="Top rated"
          icon="star"
          active={rankingMetric === "rating"}
          onPress={() => setRankingMetric("rating")}
          theme={theme}
        />
      </View>

      {sortedIdeas.length === 0 ? (
        <Surface theme={theme} elevated>
          <Text selectable style={{ color: theme.colors.text, fontSize: 18, fontWeight: "700" }}>
            No ideas ranked yet
          </Text>
          <Text selectable style={{ color: theme.colors.textMuted, fontSize: 14, marginTop: 8, lineHeight: 21 }}>
            Create an idea to populate the leaderboard.
          </Text>
        </Surface>
      ) : (
        <>
          {sortedIdeas.slice(0, 3).map((idea, index) => (
            <GradientSurface
              key={idea.id}
              theme={theme}
              colors={index === 0 ? theme.gradients.warning : index === 1 ? theme.gradients.success : theme.gradients.danger}
              style={{ padding: 16 }}
            >
              <View style={{ flexDirection: "row", gap: 14, alignItems: "center" }}>
                <View
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 24,
                    backgroundColor: "rgba(255,255,255,0.18)",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text style={{ fontSize: 24 }}>{medals[index]}</Text>
                </View>
                <View style={{ flex: 1, gap: 6 }}>
                  <Text selectable style={{ color: theme.colors.white, fontSize: 18, fontWeight: "800" }}>
                    {idea.name}
                  </Text>
                  <Text selectable style={{ color: theme.colors.white, fontSize: 14, opacity: 0.9 }}>
                    {idea.tagline}
                  </Text>
                </View>
                <Pill
                  theme={theme}
                  label={rankingMetric === "votes" ? `${idea.votes} likes` : `${idea.score} score`}
                  tone={rankingMetric === "votes" ? "danger" : getScoreTone(idea.score)}
                  style={{ backgroundColor: "rgba(255,255,255,0.16)" }}
                />
              </View>
            </GradientSurface>
          ))}

          <Surface theme={theme} elevated>
            <Text selectable style={{ color: theme.colors.text, fontSize: 16, fontWeight: "800", marginBottom: 12 }}>
              Top 5 overview
            </Text>
            <View style={{ gap: 12 }}>
              {sortedIdeas.slice(3).map((idea, index) => (
                <View
                  key={idea.id}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 12,
                    paddingVertical: 10,
                    paddingHorizontal: 12,
                    borderRadius: 18,
                    backgroundColor: theme.colors.cardMuted,
                    borderWidth: 1,
                    borderColor: theme.colors.border,
                  }}
                >
                  <Text selectable style={{ color: theme.colors.textMuted, width: 28, fontSize: 14, fontWeight: "800" }}>
                    {index + 4}
                  </Text>
                  <View style={{ flex: 1 }}>
                    <Text selectable style={{ color: theme.colors.text, fontSize: 15, fontWeight: "700" }}>
                      {idea.name}
                    </Text>
                    <Text selectable style={{ color: theme.colors.textMuted, fontSize: 13, marginTop: 2 }}>
                      {idea.tagline}
                    </Text>
                  </View>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                    <Ionicons
                      name={rankingMetric === "votes" ? "heart" : "star"}
                      size={16}
                      color={rankingMetric === "votes" ? theme.colors.danger : theme.colors.warning}
                    />
                    <Text selectable style={{ color: theme.colors.text, fontSize: 13, fontWeight: "800" }}>
                      {rankingMetric === "votes" ? idea.votes : idea.score}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </Surface>
        </>
      )}
    </ScrollView>
  );
}

function MetricToggle({
  theme,
  label,
  icon,
  active,
  onPress,
}: {
  theme: ReturnType<typeof getTheme>;
  label: string;
  icon: React.ComponentProps<typeof Ionicons>["name"];
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        flex: 1,
        minHeight: 52,
        borderRadius: 18,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1,
        borderColor: active ? "transparent" : theme.colors.border,
        backgroundColor: active ? theme.colors.accent : theme.colors.cardMuted,
      }}
    >
      <View style={{ flexDirection: "row", gap: 8, alignItems: "center" }}>
        <Ionicons name={icon} size={16} color={active ? theme.colors.white : theme.colors.text} />
        <Text style={{ color: active ? theme.colors.white : theme.colors.text, fontSize: 13, fontWeight: "800" }}>{label}</Text>
      </View>
    </Pressable>
  );
}

function getScoreTone(score: number): "success" | "warning" | "danger" {
  if (score < 40) return "danger";
  if (score < 75) return "warning";
  return "success";
}
