import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { useHabits } from "../data/HabitContext";

export default function StatsScreen() {
  const { habits, isCompletedToday } = useHabits();

  const totalHabits = habits.length;
  const completedToday = habits.filter((h) => isCompletedToday(h.id)).length;
  const longestStreak = Math.max(0, ...habits.map((h) => h.streak));
  const totalCompletions = habits.reduce((sum, h) => sum + h.completedDates.length, 0);

  // Weekly heatmap: last 7 days
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(Date.now() - (6 - i) * 86400000);
    const dateStr = date.toISOString().split("T")[0];
    const count = habits.filter((h) => h.completedDates.includes(dateStr)).length;
    return {
      label: date.toLocaleDateString("en-US", { weekday: "short" }),
      count,
      ratio: totalHabits > 0 ? count / totalHabits : 0,
    };
  });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Statistics</Text>

      {/* Summary cards */}
      <View style={styles.grid}>
        <View style={[styles.statCard, { borderLeftColor: "#3b82f6" }]}>
          <Text style={styles.statValue}>{totalHabits}</Text>
          <Text style={styles.statLabel}>Active Habits</Text>
        </View>
        <View style={[styles.statCard, { borderLeftColor: "#10b981" }]}>
          <Text style={styles.statValue}>{completedToday}</Text>
          <Text style={styles.statLabel}>Done Today</Text>
        </View>
        <View style={[styles.statCard, { borderLeftColor: "#f59e0b" }]}>
          <Text style={styles.statValue}>{longestStreak}</Text>
          <Text style={styles.statLabel}>Best Streak</Text>
        </View>
        <View style={[styles.statCard, { borderLeftColor: "#8b5cf6" }]}>
          <Text style={styles.statValue}>{totalCompletions}</Text>
          <Text style={styles.statLabel}>Total Check-ins</Text>
        </View>
      </View>

      {/* Weekly chart */}
      <Text style={styles.sectionTitle}>This Week</Text>
      <View style={styles.chart}>
        {last7Days.map((day, i) => (
          <View key={i} style={styles.chartCol}>
            <View style={styles.barContainer}>
              <View
                style={[
                  styles.bar,
                  {
                    height: `${Math.max(8, day.ratio * 100)}%`,
                    backgroundColor: day.ratio >= 1 ? "#10b981" : day.ratio > 0 ? "#3b82f6" : "#334155",
                  },
                ]}
              />
            </View>
            <Text style={styles.chartLabel}>{day.label}</Text>
            <Text style={styles.chartCount}>{day.count}</Text>
          </View>
        ))}
      </View>

      {/* Per-habit breakdown */}
      <Text style={styles.sectionTitle}>Habit Streaks</Text>
      {habits.map((h) => (
        <View key={h.id} style={styles.streakRow}>
          <Text style={styles.streakEmoji}>{h.emoji}</Text>
          <Text style={styles.streakName}>{h.name}</Text>
          <View style={styles.streakBarOuter}>
            <View
              style={[
                styles.streakBarInner,
                {
                  width: `${longestStreak > 0 ? (h.streak / longestStreak) * 100 : 0}%`,
                  backgroundColor: h.color,
                },
              ]}
            />
          </View>
          <Text style={[styles.streakCount, { color: h.color }]}>{h.streak}d</Text>
        </View>
      ))}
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
    marginBottom: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 28,
  },
  statCard: {
    width: "47%",
    backgroundColor: "#1e293b",
    borderRadius: 16,
    padding: 16,
    borderLeftWidth: 4,
  },
  statValue: {
    color: "#f1f5f9",
    fontSize: 32,
    fontWeight: "800",
  },
  statLabel: {
    color: "#64748b",
    fontSize: 13,
    marginTop: 4,
  },
  sectionTitle: {
    color: "#94a3b8",
    fontSize: 14,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 14,
  },
  chart: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#1e293b",
    borderRadius: 16,
    padding: 16,
    marginBottom: 28,
    height: 180,
  },
  chartCol: {
    flex: 1,
    alignItems: "center",
  },
  barContainer: {
    flex: 1,
    justifyContent: "flex-end",
    width: 24,
  },
  bar: {
    width: "100%",
    borderRadius: 6,
    minHeight: 8,
  },
  chartLabel: {
    color: "#64748b",
    fontSize: 11,
    marginTop: 8,
  },
  chartCount: {
    color: "#94a3b8",
    fontSize: 12,
    fontWeight: "600",
  },
  streakRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1e293b",
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    gap: 10,
  },
  streakEmoji: {
    fontSize: 20,
  },
  streakName: {
    color: "#e2e8f0",
    fontSize: 14,
    fontWeight: "600",
    width: 100,
  },
  streakBarOuter: {
    flex: 1,
    height: 8,
    backgroundColor: "#334155",
    borderRadius: 4,
    overflow: "hidden",
  },
  streakBarInner: {
    height: "100%",
    borderRadius: 4,
  },
  streakCount: {
    fontSize: 14,
    fontWeight: "700",
    width: 32,
    textAlign: "right",
  },
});
