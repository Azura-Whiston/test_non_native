import React, { createContext, useContext, useState, useCallback } from "react";

export interface Habit {
  id: string;
  name: string;
  emoji: string;
  color: string;
  streak: number;
  completedDates: string[]; // ISO date strings
  createdAt: string;
}

interface HabitContextType {
  habits: Habit[];
  addHabit: (name: string, emoji: string, color: string) => void;
  removeHabit: (id: string) => void;
  toggleToday: (id: string) => void;
  isCompletedToday: (id: string) => boolean;
}

const HabitContext = createContext<HabitContextType | null>(null);

const COLORS = ["#3b82f6", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981", "#ef4444", "#06b6d4"];

const SAMPLE_HABITS: Habit[] = [
  {
    id: "1",
    name: "Morning run",
    emoji: "\u{1F3C3}",
    color: "#3b82f6",
    streak: 5,
    completedDates: getLast5Days(),
    createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
  },
  {
    id: "2",
    name: "Read 30 min",
    emoji: "\u{1F4DA}",
    color: "#8b5cf6",
    streak: 12,
    completedDates: getLast5Days(),
    createdAt: new Date(Date.now() - 60 * 86400000).toISOString(),
  },
  {
    id: "3",
    name: "Drink 2L water",
    emoji: "\u{1F4A7}",
    color: "#06b6d4",
    streak: 3,
    completedDates: getLast3Days(),
    createdAt: new Date(Date.now() - 14 * 86400000).toISOString(),
  },
  {
    id: "4",
    name: "Meditate",
    emoji: "\u{1F9D8}",
    color: "#10b981",
    streak: 0,
    completedDates: [],
    createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
  },
];

function getLast5Days(): string[] {
  return Array.from({ length: 5 }, (_, i) =>
    new Date(Date.now() - i * 86400000).toISOString().split("T")[0]
  );
}

function getLast3Days(): string[] {
  return Array.from({ length: 3 }, (_, i) =>
    new Date(Date.now() - i * 86400000).toISOString().split("T")[0]
  );
}

function todayStr(): string {
  return new Date().toISOString().split("T")[0];
}

export function HabitProvider({ children }: { children: React.ReactNode }) {
  const [habits, setHabits] = useState<Habit[]>(SAMPLE_HABITS);

  const addHabit = useCallback((name: string, emoji: string, color: string) => {
    const newHabit: Habit = {
      id: Date.now().toString(),
      name,
      emoji,
      color: color || COLORS[Math.floor(Math.random() * COLORS.length)],
      streak: 0,
      completedDates: [],
      createdAt: new Date().toISOString(),
    };
    setHabits((prev) => [...prev, newHabit]);
  }, []);

  const removeHabit = useCallback((id: string) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  }, []);

  const toggleToday = useCallback((id: string) => {
    const today = todayStr();
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        const done = h.completedDates.includes(today);
        const completedDates = done
          ? h.completedDates.filter((d) => d !== today)
          : [...h.completedDates, today];

        // Recalculate streak
        let streak = 0;
        const sorted = [...completedDates].sort().reverse();
        for (let i = 0; i < sorted.length; i++) {
          const expected = new Date(Date.now() - i * 86400000).toISOString().split("T")[0];
          if (sorted[i] === expected) streak++;
          else break;
        }

        return { ...h, completedDates, streak };
      })
    );
  }, []);

  const isCompletedToday = useCallback(
    (id: string) => {
      const h = habits.find((h) => h.id === id);
      return h ? h.completedDates.includes(todayStr()) : false;
    },
    [habits]
  );

  return (
    <HabitContext.Provider value={{ habits, addHabit, removeHabit, toggleToday, isCompletedToday }}>
      {children}
    </HabitContext.Provider>
  );
}

export function useHabits() {
  const ctx = useContext(HabitContext);
  if (!ctx) throw new Error("useHabits must be used within HabitProvider");
  return ctx;
}
