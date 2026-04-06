import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { useHabits } from "../data/HabitContext";
import HabitCard from "../components/HabitCard";
import AddHabitModal from "../components/AddHabitModal";

export default function HomeScreen() {
  const { habits, addHabit, removeHabit, toggleToday, isCompletedToday } = useHabits();
  const [showModal, setShowModal] = useState(false);

  const completedCount = habits.filter((h) => isCompletedToday(h.id)).length;
  const progress = habits.length > 0 ? completedCount / habits.length : 0;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Today's Habits</Text>
          <Text style={styles.date}>
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </Text>
        </View>
        <TouchableOpacity onPress={() => setShowModal(true)} style={styles.addBtn}>
          <Text style={styles.addBtnText}>+</Text>
        </TouchableOpacity>
      </View>

      {/* Progress bar */}
      <View style={styles.progressSection}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
        </View>
        <Text style={styles.progressText}>
          {completedCount}/{habits.length} completed
        </Text>
      </View>

      {/* Habit list */}
      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {habits.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>{"\u{1F331}"}</Text>
            <Text style={styles.emptyText}>No habits yet</Text>
            <Text style={styles.emptySubtext}>Tap + to plant your first habit</Text>
          </View>
        ) : (
          habits.map((habit) => (
            <HabitCard
              key={habit.id}
              name={habit.name}
              emoji={habit.emoji}
              color={habit.color}
              streak={habit.streak}
              completed={isCompletedToday(habit.id)}
              onToggle={() => toggleToday(habit.id)}
              onDelete={() => removeHabit(habit.id)}
            />
          ))
        )}
      </ScrollView>

      <AddHabitModal visible={showModal} onClose={() => setShowModal(false)} onAdd={addHabit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 20,
    marginBottom: 20,
  },
  greeting: {
    color: "#f1f5f9",
    fontSize: 28,
    fontWeight: "800",
  },
  date: {
    color: "#64748b",
    fontSize: 14,
    marginTop: 4,
  },
  addBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#3b82f6",
    alignItems: "center",
    justifyContent: "center",
  },
  addBtnText: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "300",
    lineHeight: 30,
  },
  progressSection: {
    marginBottom: 20,
  },
  progressBar: {
    height: 8,
    backgroundColor: "#1e293b",
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 6,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#10b981",
    borderRadius: 4,
  },
  progressText: {
    color: "#64748b",
    fontSize: 13,
  },
  list: {
    flex: 1,
  },
  empty: {
    alignItems: "center",
    paddingTop: 60,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    color: "#94a3b8",
    fontSize: 18,
    fontWeight: "600",
  },
  emptySubtext: {
    color: "#475569",
    fontSize: 14,
    marginTop: 4,
  },
});
