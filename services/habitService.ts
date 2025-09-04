import { db } from '@/config/firebase';
import { Habit } from '@/types/habit';
import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDocs,
    orderBy,
    query,
    serverTimestamp,
    updateDoc,
    where
} from 'firebase/firestore';

const HABITS_COLLECTION = 'habits';

export class HabitService {
  // Get all habits for a user
  static async getHabits(userId: string): Promise<Habit[]> {
    try {
      const habitsRef = collection(db, HABITS_COLLECTION);
      const q = query(
        habitsRef, 
        where('userId', '==', userId),
        orderBy('createdAt', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      const habits: Habit[] = [];
      
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        habits.push({
          id: doc.id,
          name: data.name,
          description: data.description || '',
          createdAt: data.createdAt?.toDate() || new Date(),
          completedDates: data.completedDates || [],
          userId: data.userId
        });
      });
      
      return habits;
    } catch (error) {
      console.error('Error getting habits:', error);
      throw error;
    }
  }

  // Add a new habit
  static async addHabit(habit: Omit<Habit, 'id' | 'createdAt'>): Promise<string> {
    try {
      const habitsRef = collection(db, HABITS_COLLECTION);
      const docRef = await addDoc(habitsRef, {
        ...habit,
        createdAt: serverTimestamp()
      });
      return docRef.id;
    } catch (error) {
      console.error('Error adding habit:', error);
      throw error;
    }
  }

  // Update an existing habit
  static async updateHabit(habitId: string, updates: Partial<Habit>): Promise<void> {
    try {
      const habitRef = doc(db, HABITS_COLLECTION, habitId);
      await updateDoc(habitRef, {
        ...updates,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      console.error('Error updating habit:', error);
      throw error;
    }
  }

  // Delete a habit
  static async deleteHabit(habitId: string): Promise<void> {
    try {
      const habitRef = doc(db, HABITS_COLLECTION, habitId);
      await deleteDoc(habitRef);
    } catch (error) {
      console.error('Error deleting habit:', error);
      throw error;
    }
  }

  // Toggle habit completion for a specific date
  static async toggleHabitCompletion(
    habitId: string, 
    date: string, 
    isCompleted: boolean
  ): Promise<void> {
    try {
      const habitRef = doc(db, HABITS_COLLECTION, habitId);
      const habitDoc = await getDocs(query(collection(db, HABITS_COLLECTION), where('__name__', '==', habitId)));
      
      if (habitDoc.empty) {
        throw new Error('Habit not found');
      }

      const currentData = habitDoc.docs[0].data();
      const completedDates = currentData.completedDates || [];
      
      let newCompletedDates;
      if (isCompleted) {
        // Add date if not already present
        newCompletedDates = completedDates.includes(date) 
          ? completedDates 
          : [...completedDates, date];
      } else {
        // Remove date
        newCompletedDates = completedDates.filter((d: string) => d !== date);
      }

      await updateDoc(habitRef, {
        completedDates: newCompletedDates,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      console.error('Error toggling habit completion:', error);
      throw error;
    }
  }
}
