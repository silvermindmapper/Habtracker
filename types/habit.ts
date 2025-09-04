export interface Habit {
  id: string;
  name: string;
  description?: string;
  createdAt: Date;
  completedDates: string[]; // Array of date strings in YYYY-MM-DD format
  userId: string; // Firebase user ID
}

export interface HabitEntry {
  habitId: string;
  date: string; // YYYY-MM-DD format
  completed: boolean;
}
