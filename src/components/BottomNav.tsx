import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";

type Tab = "home" | "stats" | "settings";

interface Props {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const tabs: { key: Tab; label: string; icon: string }[] = [
  { key: "home", label: "Habits", icon: "\u2705" },
  { key: "stats", label: "Stats", icon: "\u{1F4CA}" },
  { key: "settings", label: "Settings", icon: "\u2699\uFE0F" },
];

export default function BottomNav({ activeTab, onTabChange }: Props) {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.key}
          onPress={() => onTabChange(tab.key)}
          style={[styles.tab, activeTab === tab.key && styles.activeTab]}
        >
          <Text style={styles.icon}>{tab.icon}</Text>
          <Text style={[styles.label, activeTab === tab.key && styles.activeLabel]}>
            {tab.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#1e293b",
    borderTopWidth: 1,
    borderTopColor: "#334155",
    paddingBottom: 8,
    paddingTop: 8,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
  },
  activeTab: {
    borderTopWidth: 2,
    borderTopColor: "#3b82f6",
  },
  icon: {
    fontSize: 20,
    marginBottom: 2,
  },
  label: {
    fontSize: 11,
    color: "#64748b",
    fontWeight: "500",
  },
  activeLabel: {
    color: "#3b82f6",
  },
});
