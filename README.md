# The Startup Idea Evaluator 🚀 – AI + Voting App

A premium, highly interactive mobile application built with React Native (Expo SDK 56) that allows users to submit their startup ideas, get instant humorous feedback from a simulated venture capitalist AI, upvote other ideas, and track rankings on a live leaderboard.

---

## 📱 Features

### 🧾 1. Idea Submission Screen
- **Smart Form Validation:** Input checks for Startup Name, Tagline (max 60 chars), and Description (min 20 chars).
- **VC AI Simulator Modal:** A multi-stage loading animation with humorous status updates simulating an AI VC reviewing the pitch (e.g., "Simulating VC eye roll...", "Analyzing buzzword concentration...").
- **Premium Rating Card:** A custom score card containing:
  - Dynamic score rating (0–100) with rating-colored circle gauges.
  - Sarcastic and funny VC critiques tailored to keywords.
  - Sector-specific **Pros** (e.g., AI/SaaS bonuses) and **Cons** (e.g., Web3 hype penalties).

### 📜 2. Idea Listing Screen
- **Persistent Local Storage:** All submissions and upvotes are stored locally using `AsyncStorage`.
- **Search & Sort Panel:** Filter ideas by keyword search. Sort by **Newest**, **Rating (Score)**, or **Votes**.
- **Interactive Idea Cards:** Displays essential stats (name, tagline, rating, votes) with an upvote action button and native sharing.
- **Expandable Details ("Read More"):** Expands cards with layout animation to reveal full description, AI VC critique, and Pros/Cons.

### 🏆 3. Leaderboard Screen
- **Interactive Metric Toggle:** Switch rankings instantly between **Top Voted** and **Top Rated by AI**.
- **3D Podium Display:** Custom visual podium for the 1st, 2nd, and 3rd place contenders with gold, silver, and bronze gradients and shadows.
- **Runners Up List:** Renders 4th and 5th rankings with ranking badges.

### 🌚 4. UX & Polish Features
- **Global Dark Mode Toggle:** Premium dark theme (default) and light theme, accessible via the top-right header button on all tabs, complete with toast feedback.
- **Custom Toast Notification System:** Non-intrusive animated status alerts that slide in from the top to confirm actions (successful submissions, double voting limits, theme toggles).
- **Persisted Upvote Safeguard:** Limits upvoting to one vote per idea per device.

---

## 🛠️ Tech Stack
- **Framework:** React Native with [Expo SDK 56](https://expo.dev/)
- **Navigation:** [Expo Router](https://docs.expo.dev/router/introduction/) (File-based tab navigation)
- **State Management:** [Zustand](https://github.com/pmndrs/zustand)
- **Storage:** [@react-native-async-storage/async-storage](https://react-native-directory.org/?search=async-storage)
- **Styling & UI:** StyleSheet API with [expo-linear-gradient](https://docs.expo.dev/versions/latest/sdk/linear-gradient/)
- **Icons:** [@expo/vector-icons](https://docs.expo.dev/guides/icons/) (Ionicons)

---

## 🚀 How to Run Locally

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended) and the Expo Go app on your iOS/Android device.

### 2. Installation
Navigate into the project directory and install dependencies:
```bash
cd startup-evaluator
npm install
```

### 3. Run Development Server
Start the Expo packager:
```bash
npm run start
```

### 4. Open the App
- **Expo Go (iOS/Android):** Scan the QR code displayed in the terminal using your camera app (iOS) or Expo Go app (Android).
- **Web Browser:** Press `w` in the terminal to launch the web version.
- **Simulators:** Press `a` for Android Emulator or `i` for iOS Simulator (requires Xcode/Android Studio).


## Expo Go Link
- https://expo.dev/preview/update?message=Expo+Go+share&updateRuntimeVersion=1.0.0&createdAt=2026-05-26T13%3A29%3A53.665Z&slug=exp&projectId=ddc192d6-9bb1-4602-a560-be093c48734a&group=25340e60-8286-4c97-b028-8f40254b58ad

## Demo Video
- https://www.loom.com/share/f07d8dc61c074b158a3f4495b612c5d2
