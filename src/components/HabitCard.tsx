import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

interface Props {
  name: string;
  emoji: string;
  color: string;
  streak: number;
  completed: boolean;
  onToggle: () => void;
  onDelete: () => void;
}

export default function HabitCard({ name, emoji, color, streak, completed, onToggle, onDelete }: Props) {
  return (
    <View style={[styles.card, { borderLeftColor: color }]}>
      <TouchableOpacity onPress={onToggle} style={styles.mainArea}>
        <View style={styles.left}>
          <Text style={styles.emoji}>{emoji}</Text>
          <View>
            <Text style={[styles.name, completed && styles.completedName]}>{name}</Text>
            {streak > 0 && (
              <Text style={styles.streak}>
                {"\u{1F525}"} {streak} day streak
              </Text>
            )}
          </View>
        </View>
        <View style={[styles.checkbox, completed && { backgroundColor: color, borderColor: color }]}>
          {completed && <Text style={styles.check}>{"\u2713"}</Text>}
        </View>
      </TouchableOpacity>
      <TouchableOpacity onPress={onDelete} style={styles.deleteBtn}>
        <Text style={styles.deleteText}>{"\u00D7"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1e293b",
    borderRadius: 16,
    borderLeftWidth: 4,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    overflow: "hidden",
  },
  mainArea: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  emoji: {
    fontSize: 28,
  },
  name: {
    color: "#e2e8f0",
    fontSize: 16,
    fontWeight: "600",
  },
  completedName: {
    color: "#64748b",
    textDecorationLine: "line-through",
  },
  streak: {
    color: "#f59e0b",
    fontSize: 12,
    marginTop: 2,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#475569",
    alignItems: "center",
    justifyContent: "center",
  },
  check: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  deleteBtn: {
    paddingHorizontal: 14,
    paddingVertical: 16,
    alignSelf: "stretch",
    justifyContent: "center",
  },
  deleteText: {
    color: "#475569",
    fontSize: 20,
  },
});
