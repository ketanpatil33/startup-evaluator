import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { evaluateStartupIdea, AIEvaluation } from "../utils/aiEvaluator";

export interface Comment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface Idea extends AIEvaluation {
  id: string;
  name: string;
  tagline: string;
  description: string;
  votes: number;
  dislikes: number;
  comments: Comment[];
  createdAt: string;
}

interface IdeaState {
  ideas: Idea[];
  likedIds: string[];
  dislikedIds: string[];
  isDarkMode: boolean;
  isLoaded: boolean;

  loadState: () => Promise<void>;
  addIdea: (name: string, tagline: string, description: string) => Idea;
  likeIdea: (id: string) => { success: boolean; message: string };
  dislikeIdea: (id: string) => { success: boolean; message: string };
  addComment: (id: string, text: string) => { success: boolean; message: string };
  toggleTheme: () => void;
  resetAll: () => Promise<void>;
}

const STORAGE_KEY = "@startup_evaluator_state";

const normalizeIdea = (idea: Partial<Idea> & Record<string, unknown>): Idea => ({
  id: String(idea.id ?? ""),
  name: String(idea.name ?? "Untitled"),
  tagline: String(idea.tagline ?? ""),
  description: String(idea.description ?? ""),
  score: Number(idea.score ?? 0),
  verdict: String(idea.verdict ?? ""),
  badge: String(idea.badge ?? ""),
  critique: String(idea.critique ?? ""),
  pros: Array.isArray(idea.pros) ? idea.pros.map(String) : [],
  cons: Array.isArray(idea.cons) ? idea.cons.map(String) : [],
  votes: Number(idea.votes ?? 0),
  dislikes: Number(idea.dislikes ?? 0),
  comments: Array.isArray(idea.comments)
    ? (idea.comments as Comment[]).map((comment) => ({
        id: String(comment.id ?? `comment-${Date.now()}`),
        author: String(comment.author ?? "Guest"),
        text: String(comment.text ?? ""),
        createdAt: String(comment.createdAt ?? new Date().toISOString()),
      }))
    : [],
  createdAt: String(idea.createdAt ?? new Date().toISOString()),
});

const SEED_IDEAS: Idea[] = [
  {
    id: "seed-1",
    name: "PromptVC",
    tagline: "Replace your board with a system prompt",
    description: "An autonomous AI board of directors that rejects your pitches, demands 80% equity, and sends passive-aggressive Slack messages 24/7. Fully fine-tuned on real Silicon Valley investor tweets.",
    score: 87,
    verdict: "Next Unicorn Candidate 🦄",
    badge: "VC Bait",
    critique: "Shut up and take our fake VC money! It hits all the right notes. It's buzzword-compatible, targets an insanely bloated market of founders seeking approval, and sounds like it was written by an elite marketing consultant.",
    pros: ["Includes hot sector keywords: AI", "SaaS Valuation Boost"],
    cons: ["Lacks immediate revenue generation from dogs"],
    votes: 25,
    dislikes: 2,
    comments: [
      {
        id: "seed-1-comment-1",
        author: "Nora",
        text: "This feels like the perfect demo-day opener.",
        createdAt: new Date(Date.now() - 3600000).toISOString(),
      },
    ],
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: "seed-2",
    name: "Uber for Cats",
    tagline: "Get your feline from A to B",
    description: "A premium ride-sharing app specifically for cats. Drivers are equipped with catnip, laser pointers, heated seats, and organic scratch posts. Absolutely no dogs allowed.",
    score: 38,
    verdict: "The Pivot Candidate 🌀",
    badge: "Needs a Miracle",
    critique: "We checked the unit economics. Cats don't have credit cards. Who is paying? The owners? They can't even get their cats to sit on command, let alone order an Uber. Complete pivot recommended.",
    pros: ["Dogecoin Vibe Compatibility"],
    cons: ["Relies on outdated hype: UBER"],
    votes: 14,
    dislikes: 4,
    comments: [],
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: "seed-3",
    name: "CryptoCupcake",
    tagline: "Baking on the blockchain",
    description: "Decentralized baked goods where every cupcake is an NFT. Proof-of-Taste consensus algorithm ensures every bite is verified on the Solana ledger. Burn tokens, not calories.",
    score: 12,
    verdict: "Dead on Arrival 💀",
    badge: "Bin Material",
    critique: "We checked our calendars and it's not 2021 anymore. But hey, if you want to burn VC cash on gas fees to get a stale muffin, be our guest! The tech is too complex for cupcakes.",
    pros: ["Uses letters from the alphabet"],
    cons: ["Relies on outdated hype: BLOCKCHAIN"],
    votes: 3,
    dislikes: 8,
    comments: [],
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
  },
  {
    id: "seed-4",
    name: "SaaS for Sloths",
    tagline: "Automating the slow lane",
    description: "An AI-powered project management tool for sloths. It extends deadlines automatically by 6 months and sends reminders every fortnight. Highly optimized for afternoon naps.",
    score: 52,
    verdict: "Uninspired Copycat 🐑",
    badge: "Standard SaaS",
    critique: "It's like a spreadsheet, but slower. Which perfectly matches your target audience! Honestly, this is just Trello but with more leaves. The AI helps offset the sloth delay.",
    pros: ["Includes hot sector keywords: AI", "SaaS Valuation Boost"],
    cons: ["Lacks immediate revenue generation from dogs"],
    votes: 8,
    dislikes: 1,
    comments: [],
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
  },
];

const saveState = (state: Pick<IdeaState, "ideas" | "likedIds" | "dislikedIds" | "isDarkMode">) => {
  AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      ideas: state.ideas,
      likedIds: state.likedIds,
      dislikedIds: state.dislikedIds,
      isDarkMode: state.isDarkMode,
    })
  ).catch((error) => console.error("Failed to persist idea state", error));
};

export const useIdeaStore = create<IdeaState>((set, get) => ({
  ideas: [],
  likedIds: [],
  dislikedIds: [],
  isDarkMode: true,
  isLoaded: false,

  loadState: async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (!stored) {
        const initialState = {
          ideas: SEED_IDEAS,
          likedIds: [],
          dislikedIds: [],
          isDarkMode: true,
        };
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(initialState));
        set({ ...initialState, isLoaded: true });
        return;
      }

      const parsed = JSON.parse(stored);
      set({
        ideas: Array.isArray(parsed.ideas) ? parsed.ideas.map(normalizeIdea) : SEED_IDEAS,
        likedIds: Array.isArray(parsed.likedIds) ? parsed.likedIds : Array.isArray(parsed.votedIds) ? parsed.votedIds : [],
        dislikedIds: Array.isArray(parsed.dislikedIds) ? parsed.dislikedIds : [],
        isDarkMode: parsed.isDarkMode !== undefined ? parsed.isDarkMode : true,
        isLoaded: true,
      });
    } catch (error) {
      console.error("Failed to load storage state", error);
      set({ ideas: SEED_IDEAS, isLoaded: true });
    }
  },

  addIdea: (name, tagline, description) => {
    const evaluation = evaluateStartupIdea(name, tagline, description);
    const newIdea: Idea = {
      id: `idea-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      name,
      tagline,
      description,
      votes: 0,
      dislikes: 0,
      comments: [],
      createdAt: new Date().toISOString(),
      ...evaluation,
    };

    const updatedIdeas = [newIdea, ...get().ideas];
    set({ ideas: updatedIdeas });
    saveState({
      ideas: updatedIdeas,
      likedIds: get().likedIds,
      dislikedIds: get().dislikedIds,
      isDarkMode: get().isDarkMode,
    });

    return newIdea;
  },

  likeIdea: (id) => {
    const { ideas, likedIds, dislikedIds, isDarkMode } = get();

    if (likedIds.includes(id)) {
      return { success: false, message: "You already liked this idea." };
    }

    const wasDisliked = dislikedIds.includes(id);
    const nextLikedIds = [...likedIds, id];
    const nextDislikedIds = dislikedIds.filter((item) => item !== id);

    const updatedIdeas = ideas.map((idea) => {
      if (idea.id !== id) {
        return idea;
      }

      return {
        ...idea,
        votes: idea.votes + 1,
        dislikes: wasDisliked ? Math.max(idea.dislikes - 1, 0) : idea.dislikes,
      };
    });

    set({ ideas: updatedIdeas, likedIds: nextLikedIds, dislikedIds: nextDislikedIds });
    saveState({ ideas: updatedIdeas, likedIds: nextLikedIds, dislikedIds: nextDislikedIds, isDarkMode });

    return { success: true, message: "Like added." };
  },

  dislikeIdea: (id) => {
    const { ideas, likedIds, dislikedIds, isDarkMode } = get();

    if (dislikedIds.includes(id)) {
      return { success: false, message: "You already disliked this idea." };
    }

    const wasLiked = likedIds.includes(id);
    const nextDislikedIds = [...dislikedIds, id];
    const nextLikedIds = likedIds.filter((item) => item !== id);

    const updatedIdeas = ideas.map((idea) => {
      if (idea.id !== id) {
        return idea;
      }

      return {
        ...idea,
        dislikes: idea.dislikes + 1,
        votes: wasLiked ? Math.max(idea.votes - 1, 0) : idea.votes,
      };
    });

    set({ ideas: updatedIdeas, likedIds: nextLikedIds, dislikedIds: nextDislikedIds });
    saveState({ ideas: updatedIdeas, likedIds: nextLikedIds, dislikedIds: nextDislikedIds, isDarkMode });

    return { success: true, message: "Dislike added." };
  },

  addComment: (id, text) => {
    const trimmed = text.trim();
    if (!trimmed) {
      return { success: false, message: "Write a comment before posting." };
    }

    const { ideas, isDarkMode } = get();
    const updatedIdeas = ideas.map((idea) => {
      if (idea.id !== id) {
        return idea;
      }

      return {
        ...idea,
        comments: [
          {
            id: `comment-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
            author: "You",
            text: trimmed,
            createdAt: new Date().toISOString(),
          },
          ...idea.comments,
        ],
      };
    });

    set({ ideas: updatedIdeas });
    saveState({ ideas: updatedIdeas, likedIds: get().likedIds, dislikedIds: get().dislikedIds, isDarkMode });

    return { success: true, message: "Comment added." };
  },

  toggleTheme: () => {
    const nextMode = !get().isDarkMode;
    set({ isDarkMode: nextMode });
    saveState({
      ideas: get().ideas,
      likedIds: get().likedIds,
      dislikedIds: get().dislikedIds,
      isDarkMode: nextMode,
    });
  },

  resetAll: async () => {
    const freshState = {
      ideas: SEED_IDEAS,
      likedIds: [],
      dislikedIds: [],
      isDarkMode: true,
    };

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(freshState));
    set({ ...freshState, isLoaded: true });
  },
}));
