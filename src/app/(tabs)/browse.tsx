import React, { useState } from "react";
import {
  FlatList,
  LayoutAnimation,
  Platform,
  Pressable,
  Share,
  Text,
  TextInput,
  UIManager,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useIdeaStore, Idea } from "../../store/ideaStore";
import { useToast } from "../../components/Toast";
import { getTheme } from "../../theme/fintech";
import { Pill, Surface } from "../../components/fintech-ui";

if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function BrowseScreen() {
  const { ideas, likedIds, dislikedIds, likeIdea, dislikeIdea, addComment, isDarkMode } = useIdeaStore();
  const { showToast } = useToast();
  const theme = getTheme(isDarkMode);

  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"rating" | "votes" | "newest">("newest");
  const [expandedIds, setExpandedIds] = useState<string[]>([]);
  const [activeCommentId, setActiveCommentId] = useState<string | null>(null);
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});

  const toggleExpand = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleLike = (id: string, name: string) => {
    const result = likeIdea(id);
    showToast(result.success ? `Liked “${name}”` : result.message, result.success ? "success" : "error");
  };

  const handleDislike = (id: string, name: string) => {
    const result = dislikeIdea(id);
    showToast(result.success ? `Disliked “${name}”` : result.message, result.success ? "info" : "error");
  };

  const handleShare = async (idea: Idea) => {
    const shareMessage = `Check out this startup idea evaluated by AI!\n\n🚀 ${idea.name} - ${idea.tagline}\n📊 Score: ${idea.score}/100 (${idea.badge})\n\nCritique: "${idea.critique}"`;
    try {
      await Share.share({ message: shareMessage });
    } catch {
      showToast("Failed to share", "error");
    }
  };

  const handleComment = (id: string) => {
    const text = commentDrafts[id]?.trim() ?? "";
    if (!text) {
      showToast("Add a comment before posting", "error");
      return;
    }

    const result = addComment(id, text);
    if (result.success) {
      setCommentDrafts((prev) => ({ ...prev, [id]: "" }));
      setActiveCommentId(id);
      showToast("Comment posted", "success");
    } else {
      showToast(result.message, "error");
    }
  };

  const filteredIdeas = ideas
    .filter((idea) => {
      const matchText = `${idea.name} ${idea.tagline} ${idea.description}`.toLowerCase();
      return matchText.includes(searchQuery.toLowerCase());
    })
    .sort((a, b) => {
      if (sortBy === "rating") return b.score - a.score;
      if (sortBy === "votes") return b.votes - a.votes;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  return (
    <FlatList
      data={filteredIdeas}
      keyExtractor={(item) => item.id}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ paddingTop: 8, paddingBottom: 140 }}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
        <View style={{ paddingHorizontal: 16, paddingBottom: 14, gap: 14 }}>
          <View style={{ gap: 8 }}>
            <Text selectable style={{ color: theme.colors.text, fontSize: 32, fontWeight: "800", letterSpacing: -1.2 }}>
              Startup feed
            </Text>
            <Text selectable style={{ color: theme.colors.textMuted, fontSize: 15, lineHeight: 22 }}>
              Discover sharp ideas, join the conversation, and quickly react to the best pitches.
            </Text>
          </View>

          <View
            style={{
              minHeight: 56,
              borderRadius: 22,
              backgroundColor: theme.colors.cardMuted,
              borderWidth: 1,
              borderColor: theme.colors.border,
              flexDirection: "row",
              alignItems: "center",
              paddingHorizontal: 14,
              gap: 10,
            }}
          >
            <Ionicons name="search" size={18} color={theme.colors.textMuted} />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search ideas"
              placeholderTextColor={theme.colors.textMuted}
              style={{ flex: 1, color: theme.colors.text, fontSize: 15 }}
            />
            {searchQuery ? (
              <Pressable onPress={() => setSearchQuery("")}>
                <Ionicons name="close-circle" size={18} color={theme.colors.textMuted} />
              </Pressable>
            ) : null}
          </View>

          <View style={{ flexDirection: "row", gap: 10, justifyContent: "space-between" }}>
            <SortChip label="Latest" active={sortBy === "newest"} icon="time-outline" onPress={() => setSortBy("newest")} theme={theme} />
            <SortChip label="Top Rated" active={sortBy === "rating"} icon="star-outline" onPress={() => setSortBy("rating")} theme={theme} />
            <SortChip
              label="Most Liked"
              active={sortBy === "votes"}
              icon="heart-outline"
              onPress={() => setSortBy("votes")}
              theme={theme}
              darkModeStyle
            />
          </View>
        </View>
      }
      renderItem={({ item }) => {
        const expanded = expandedIds.includes(item.id);
        const hasLiked = likedIds.includes(item.id);
        const hasDisliked = dislikedIds.includes(item.id);
        const isCommenting = activeCommentId === item.id;

        return (
          <View style={{ paddingHorizontal: 12, paddingBottom: 12 }}>
            <Surface theme={theme} elevated style={{ padding: 16 }}>
              <View style={{ gap: 14 }}>
                <View style={{ flexDirection: "row", gap: 12, alignItems: "flex-start" }}>
                  <View
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 21,
                      backgroundColor: theme.colors.cardMuted,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Text style={{ color: theme.colors.text, fontSize: 15, fontWeight: "800" }}>
                      {item.name.slice(0, 1).toUpperCase()}
                    </Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                      <Text selectable style={{ color: theme.colors.text, fontSize: 16, fontWeight: "700" }}>
                        {item.name}
                      </Text>
                      <Text selectable style={{ color: theme.colors.textMuted, fontSize: 13 }}>
                        @{item.name.toLowerCase().replace(/\s+/g, "")}
                      </Text>
                      <Text selectable style={{ color: theme.colors.textMuted, fontSize: 13 }}>
                        · {formatRelativeDate(item.createdAt)}
                      </Text>
                    </View>
                    <Text selectable style={{ color: theme.colors.textMuted, fontSize: 14, marginTop: 2 }}>
                      {item.tagline}
                    </Text>
                  </View>
                  <Pill theme={theme} label={`${item.score}`} tone={getScoreTone(item.score)} />
                </View>

                <View style={{ gap: 10 }}>
                  <Text selectable style={{ color: theme.colors.text, fontSize: 15, lineHeight: 22 }}>
                    {expanded ? item.description : trimText(item.description, 130)}
                  </Text>
                  <Text selectable style={{ color: theme.colors.textSoft, fontSize: 14, lineHeight: 21 }}>
                    &ldquo;{item.critique}&rdquo;
                  </Text>
                </View>

                {expanded ? (
                  <View style={{ gap: 10 }}>
                    <MetaBlock theme={theme} title="Pros" items={item.pros} positive />
                    <MetaBlock theme={theme} title="Cons" items={item.cons} />
                  </View>
                ) : null}

                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                  <View style={{ flexDirection: "row", gap: 12 }}>
                    <FeedAction
                      theme={theme}
                      icon={hasLiked ? "heart" : "heart-outline"}
                      label={String(item.votes)}
                      active={hasLiked}
                      onPress={() => handleLike(item.id, item.name)}
                    />
                    <FeedAction
                      theme={theme}
                      icon={hasDisliked ? "thumbs-down" : "thumbs-down-outline"}
                      label={String(item.dislikes)}
                      active={hasDisliked}
                      onPress={() => handleDislike(item.id, item.name)}
                    />
                    <FeedAction
                      theme={theme}
                      icon={isCommenting ? "chatbubble" : "chatbubble-outline"}
                      label={item.comments.length > 0 ? String(item.comments.length) : "add"}
                      active={isCommenting}
                      onPress={() => {
                        setActiveCommentId(isCommenting ? null : item.id);
                        setExpandedIds((prev) => (prev.includes(item.id) ? prev : [...prev, item.id]));
                      }}
                    />
                    <FeedAction
                      theme={theme}
                      icon="paper-plane-outline"
                      label="share"
                      onPress={() => handleShare(item)}
                    />
                  </View>
                  <Pressable
                    onPress={() => toggleExpand(item.id)}
                    style={{ paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999, backgroundColor: theme.colors.cardMuted }}
                  >
                    <Text selectable style={{ color: theme.colors.text, fontSize: 13, fontWeight: "700" }}>
                      {expanded ? "Collapse" : "Read more"}
                    </Text>
                  </Pressable>
                </View>

                {isCommenting ? (
                  <View style={{ gap: 10, paddingTop: 4 }}>
                    <View
                      style={{
                        borderRadius: 18,
                        borderWidth: 1,
                        borderColor: theme.colors.border,
                        backgroundColor: theme.colors.cardMuted,
                        paddingHorizontal: 14,
                        paddingVertical: 12,
                      }}
                    >
                      <TextInput
                        value={commentDrafts[item.id] ?? ""}
                        onChangeText={(text) => setCommentDrafts((prev) => ({ ...prev, [item.id]: text }))}
                        placeholder="Add a comment"
                        placeholderTextColor={theme.colors.textMuted}
                        multiline
                        style={{ minHeight: 72, color: theme.colors.text, fontSize: 14, lineHeight: 20 }}
                      />
                    </View>
                    <Pressable
                      onPress={() => handleComment(item.id)}
                      style={{ alignSelf: "flex-end", paddingHorizontal: 16, paddingVertical: 10, borderRadius: 999, backgroundColor: theme.colors.accent }}
                    >
                      <Text style={{ color: theme.colors.white, fontSize: 13, fontWeight: "800" }}>Post comment</Text>
                    </Pressable>
                    {item.comments.length > 0 ? (
                      <View style={{ gap: 8, paddingTop: 6 }}>
                        {item.comments.slice(0, 3).map((comment) => (
                          <View
                            key={comment.id}
                            style={{
                              borderRadius: 16,
                              padding: 12,
                              backgroundColor: theme.colors.cardMuted,
                              borderWidth: 1,
                              borderColor: theme.colors.border,
                            }}
                          >
                            <Text selectable style={{ color: theme.colors.text, fontSize: 13, fontWeight: "700", marginBottom: 4 }}>
                              {comment.author}
                            </Text>
                            <Text selectable style={{ color: theme.colors.textSoft, fontSize: 13, lineHeight: 19 }}>
                              {comment.text}
                            </Text>
                          </View>
                        ))}
                      </View>
                    ) : null}
                  </View>
                ) : null}
              </View>
            </Surface>
          </View>
        );
      }}
      ListEmptyComponent={
        <View style={{ paddingHorizontal: 16 }}>
          <Surface theme={theme} elevated>
            <Text selectable style={{ color: theme.colors.text, fontSize: 18, fontWeight: "700" }}>
              Nothing here yet
            </Text>
            <Text selectable style={{ color: theme.colors.textMuted, fontSize: 14, marginTop: 8, lineHeight: 21 }}>
              Submit a startup idea to start the feed.
            </Text>
          </Surface>
        </View>
      }
    />
  );
}

function SortChip({
  theme,
  label,
  icon,
  active,
  onPress,
  darkModeStyle = false,
}: {
  theme: ReturnType<typeof getTheme>;
  label: string;
  icon: React.ComponentProps<typeof Ionicons>["name"];
  active: boolean;
  onPress: () => void;
  darkModeStyle?: boolean;
}) {
  return (
    <Pressable onPress={onPress} style={{ flex: 1 }}>
      {active ? (
        darkModeStyle ? (
          <View
            style={{
              minHeight: 54,
              borderRadius: 20,
              justifyContent: "center",
              alignItems: "center",
              paddingHorizontal: 12,
              backgroundColor: "#111111",
            }}
          >
            <View style={{ flexDirection: "row", gap: 8, alignItems: "center" }}>
              <Ionicons name={icon} size={16} color="#FFFFFF" />
              <Text style={{ color: "#FFFFFF", fontSize: 13, fontWeight: "800" }}>{label}</Text>
            </View>
          </View>
        ) : (
          <LinearGradient
            colors={theme.gradients.accent}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              minHeight: 54,
              borderRadius: 20,
              justifyContent: "center",
              alignItems: "center",
              paddingHorizontal: 12,
            }}
          >
            <View style={{ flexDirection: "row", gap: 8, alignItems: "center" }}>
              <Ionicons name={icon} size={16} color={theme.colors.white} />
              <Text style={{ color: theme.colors.white, fontSize: 13, fontWeight: "800" }}>{label}</Text>
            </View>
          </LinearGradient>
        )
      ) : (
        <View
          style={{
            minHeight: 54,
            borderRadius: 20,
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 12,
            borderWidth: 1,
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.cardMuted,
          }}
        >
          <View style={{ flexDirection: "row", gap: 8, alignItems: "center" }}>
            <Ionicons name={icon} size={16} color={theme.colors.textMuted} />
            <Text style={{ color: theme.colors.text, fontSize: 13, fontWeight: "800" }}>{label}</Text>
          </View>
        </View>
      )}
    </Pressable>
  );
}

function FeedAction({
  theme,
  icon,
  label,
  active,
  onPress,
}: {
  theme: ReturnType<typeof getTheme>;
  icon: React.ComponentProps<typeof Ionicons>["name"];
  label: string;
  active?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={{ flexDirection: "row", alignItems: "center", gap: 6, paddingVertical: 4 }}>
      <Ionicons
        name={icon}
        size={18}
        color={active ? theme.colors.danger : theme.colors.textMuted}
      />
      <Text style={{ color: active ? theme.colors.text : theme.colors.textMuted, fontSize: 13, fontWeight: "700" }}>
        {label}
      </Text>
    </Pressable>
  );
}

function MetaBlock({
  theme,
  title,
  items,
  positive,
}: {
  theme: ReturnType<typeof getTheme>;
  title: string;
  items: string[];
  positive?: boolean;
}) {
  return (
    <View style={{ padding: 12, borderRadius: 16, backgroundColor: theme.colors.cardMuted }}>
      <Text selectable style={{ color: positive ? theme.colors.success : theme.colors.text, fontSize: 13, fontWeight: "700", marginBottom: 8 }}>
        {title}
      </Text>
      {items.map((item, index) => (
        <Text key={index} selectable style={{ color: theme.colors.textSoft, fontSize: 14, lineHeight: 21 }}>
          • {item}
        </Text>
      ))}
    </View>
  );
}

function trimText(text: string, max: number) {
  return text.length <= max ? text : `${text.slice(0, max).trim()}...`;
}

function formatRelativeDate(value: string) {
  const elapsed = Date.now() - new Date(value).getTime();
  const hours = Math.floor(elapsed / 3600000);
  if (hours < 1) return "now";
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  return `${days}d`;
}

function getScoreTone(score: number): "success" | "warning" | "danger" {
  if (score < 40) return "danger";
  if (score < 75) return "warning";
  return "success";
}
