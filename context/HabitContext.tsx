import { HabitService } from '@/services/habitService';
import { Habit } from '@/types/habit';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';

interface HabitContextType {
  habits: Habit[];
  loading: boolean;
  addHabit: (name: string, description?: string) => Promise<void>;
  deleteHabit: (id: string) => Promise<void>;
  updateHabit: (id: string, name: string, description?: string) => Promise<void>;
  toggleHabitCompletion: (habitId: string, date: string) => Promise<void>;
  getHabitStreak: (habitId: string) => number;
}

const HabitContext = createContext<HabitContextType | undefined>(undefined);

export const useHabits = () => {
  const context = useContext(HabitContext);
  if (!context) {
    throw new Error('useHabits must be used within a HabitProvider');
  }
  return context;
};

interface HabitProviderProps {
  children: ReactNode;
}

export const HabitProvider: React.FC<HabitProviderProps> = ({ children }) => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  // Load habits when user changes
  useEffect(() => {
    if (user) {
      loadHabits();
    } else {
      setHabits([]);
    }
  }, [user]);

  const loadHabits = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      const userHabits = await HabitService.getHabits(user.uid);
      setHabits(userHabits);
    } catch (error) {
      console.error('Error loading habits:', error);
    } finally {
      setLoading(false);
    }
  };

  const addHabit = async (name: string, description?: string) => {
    if (!user) throw new Error('User not authenticated');
    
    try {
      const habitData = {
        name,
        description,
        completedDates: [],
        userId: user.uid,
      };
      
      const habitId = await HabitService.addHabit(habitData);
      const newHabit: Habit = {
        id: habitId,
        ...habitData,
        createdAt: new Date(),
      };
      
      setHabits(prev => [newHabit, ...prev]);
    } catch (error) {
      console.error('Error adding habit:', error);
      throw error;
    }
  };

  const deleteHabit = async (id: string) => {
    try {
      await HabitService.deleteHabit(id);
      setHabits(prev => prev.filter(habit => habit.id !== id));
    } catch (error) {
      console.error('Error deleting habit:', error);
      throw error;
    }
  };

  const updateHabit = async (id: string, name: string, description?: string) => {
    try {
      await HabitService.updateHabit(id, { name, description });
      setHabits(prev => prev.map(habit => 
        habit.id === id 
          ? { ...habit, name, description }
          : habit
      ));
    } catch (error) {
      console.error('Error updating habit:', error);
      throw error;
    }
  };

  const toggleHabitCompletion = async (habitId: string, date: string) => {
    try {
      const habit = habits.find(h => h.id === habitId);
      if (!habit) return;
      
      const isCompleted = habit.completedDates.includes(date);
      await HabitService.toggleHabitCompletion(habitId, date, !isCompleted);
      
      setHabits(prev => prev.map(habit => {
        if (habit.id === habitId) {
          return {
            ...habit,
            completedDates: isCompleted
              ? habit.completedDates.filter(d => d !== date)
              : [...habit.completedDates, date]
          };
        }
        return habit;
      }));
    } catch (error) {
      console.error('Error toggling habit completion:', error);
      throw error;
    }
  };

  const getHabitStreak = (habitId: string): number => {
    const habit = habits.find(h => h.id === habitId);
    if (!habit || habit.completedDates.length === 0) return 0;

    const sortedDates = habit.completedDates
      .map(date => new Date(date))
      .sort((a, b) => b.getTime() - a.getTime());

    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < sortedDates.length; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      checkDate.setHours(0, 0, 0, 0);

      const hasCompletedOnDate = sortedDates.some(date => {
        const dateOnly = new Date(date);
        dateOnly.setHours(0, 0, 0, 0);
        return dateOnly.getTime() === checkDate.getTime();
      });

      if (hasCompletedOnDate) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  };

  const value: HabitContextType = {
    habits,
    loading,
    addHabit,
    deleteHabit,
    updateHabit,
    toggleHabitCompletion,
    getHabitStreak,
  };

  return (
    <HabitContext.Provider value={value}>
      {children}
    </HabitContext.Provider>
  );
};
