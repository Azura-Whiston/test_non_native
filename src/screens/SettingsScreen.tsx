import React, { useState } from "react";
import { View, Text, Switch, ScrollView, TouchableOpacity, StyleSheet } from "react-native";

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [soundEffects, setSoundEffects] = useState(true);
  const [weekStart, setWeekStart] = useState<"mon" | "sun">("mon");

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Settings</Text>

      <Text style={styles.sectionLabel}>Preferences</Text>
      <View style={styles.section}>
        <View style={styles.row}>
          <View>
            <Text style={styles.rowLabel}>Notifications</Text>
            <Text style={styles.rowDesc}>Daily reminders for habits</Text>
          </View>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: "#334155", true: "#3b82f6" }}
            thumbColor="#f1f5f9"
          />
        </View>
        <View style={styles.divider} />
        <View style={styles.row}>
          <View>
            <Text style={styles.rowLabel}>Dark Mode</Text>
            <Text style={styles.rowDesc}>Use dark theme</Text>
          </View>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: "#334155", true: "#3b82f6" }}
            thumbColor="#f1f5f9"
          />
        </View>
        <View style={styles.divider} />
        <View style={styles.row}>
          <View>
            <Text style={styles.rowLabel}>Sound Effects</Text>
            <Text style={styles.rowDesc}>Play sound on completion</Text>
          </View>
          <Switch
            value={soundEffects}
            onValueChange={setSoundEffects}
            trackColor={{ false: "#334155", true: "#3b82f6" }}
            thumbColor="#f1f5f9"
          />
        </View>
      </View>

      <Text style={styles.sectionLabel}>Week Starts On</Text>
      <View style={styles.section}>
        <View style={styles.toggleRow}>
          <TouchableOpacity
            onPress={() => setWeekStart("mon")}
            style={[styles.toggleBtn, weekStart === "mon" && styles.toggleBtnActive]}
          >
            <Text style={[styles.toggleText, weekStart === "mon" && styles.toggleTextActive]}>
              Monday
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setWeekStart("sun")}
            style={[styles.toggleBtn, weekStart === "sun" && styles.toggleBtnActive]}
          >
            <Text style={[styles.toggleText, weekStart === "sun" && styles.toggleTextActive]}>
              Sunday
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.sectionLabel}>About</Text>
      <View style={styles.section}>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Version</Text>
          <Text style={styles.rowValue}>1.0.0</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Built with</Text>
          <Text style={styles.rowValue}>React Native + Expo</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerEmoji}>{"\u{1F40D}"}</Text>
        <Text style={styles.footerText}>Hydra Habits</Text>
        <Text style={styles.footerSub}>Build better routines, one day at a time</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  title: {
    color: "#f1f5f9",
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 24,
  },
  sectionLabel: {
    color: "#94a3b8",
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 8,
    marginLeft: 4,
  },
  section: {
    backgroundColor: "#1e293b",
    borderRadius: 16,
    marginBottom: 24,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  divider: {
    height: 1,
    backgroundColor: "#334155",
    marginHorizontal: 16,
  },
  rowLabel: {
    color: "#e2e8f0",
    fontSize: 16,
    fontWeight: "600",
  },
  rowDesc: {
    color: "#64748b",
    fontSize: 13,
    marginTop: 2,
  },
  rowValue: {
    color: "#64748b",
    fontSize: 14,
  },
  toggleRow: {
    flexDirection: "row",
    padding: 6,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  toggleBtnActive: {
    backgroundColor: "#3b82f6",
  },
  toggleText: {
    color: "#64748b",
    fontSize: 14,
    fontWeight: "600",
  },
  toggleTextActive: {
    color: "#fff",
  },
  footer: {
    alignItems: "center",
    paddingVertical: 32,
  },
  footerEmoji: {
    fontSize: 40,
    marginBottom: 8,
  },
  footerText: {
    color: "#475569",
    fontSize: 16,
    fontWeight: "700",
  },
  footerSub: {
    color: "#334155",
    fontSize: 13,
    marginTop: 4,
  },
});
