import React, { useState } from "react";
import { SafeAreaView, StatusBar, StyleSheet } from "react-native";
import { HabitProvider } from "./src/data/HabitContext";
import HomeScreen from "./src/screens/HomeScreen";
import StatsScreen from "./src/screens/StatsScreen";
import SettingsScreen from "./src/screens/SettingsScreen";
import BottomNav from "./src/components/BottomNav";

type Tab = "home" | "stats" | "settings";

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("home");

  return (
    <HabitProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#0f172a" />
        {activeTab === "home" && <HomeScreen />}
        {activeTab === "stats" && <StatsScreen />}
        {activeTab === "settings" && <SettingsScreen />}
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      </SafeAreaView>
    </HabitProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
  },
});
