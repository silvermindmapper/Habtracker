import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useHabits } from '@/context/HabitContext';
import { Habit } from '@/types/habit';
import React from 'react';
import { Alert, Platform, StyleSheet, TouchableOpacity } from 'react-native';

interface HabitCardProps {
  habit: Habit;
  onEdit: (habit: Habit) => void;
}

export const HabitCard: React.FC<HabitCardProps> = ({ habit, onEdit }) => {
  const { toggleHabitCompletion, getHabitStreak, deleteHabit } = useHabits();
  
  const today = new Date().toISOString().split('T')[0];
  const isCompletedToday = habit.completedDates.includes(today);
  const streak = getHabitStreak(habit.id);

  const handleToggle = async () => {
    try {
      await toggleHabitCompletion(habit.id, today);
    } catch (error) {
      Alert.alert('Error', 'Failed to update habit. Please try again.');
    }
  };

  const handleDelete = () => {
    if (Platform.OS === 'web') {
      // Use browser confirm for web
      const confirmed = window.confirm(`Are you sure you want to delete "${habit.name}"?`);
      
      if (confirmed) {
        performDelete();
      }
    } else {
      // Use React Native Alert for mobile
      Alert.alert(
        'Delete Habit',
        `Are you sure you want to delete "${habit.name}"?`,
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'Delete', 
            style: 'destructive',
            onPress: performDelete
          }
        ]
      );
    }
  };

  const performDelete = async () => {
    try {
      await deleteHabit(habit.id);
    } catch (error) {
      console.error('Error deleting habit:', error);
      if (Platform.OS === 'web') {
        alert('Failed to delete habit. Please try again.');
      } else {
        Alert.alert('Error', 'Failed to delete habit. Please try again.');
      }
    }
  };

  return (
    <ThemedView style={styles.card}>
      <ThemedView style={styles.header}>
        <ThemedText type="subtitle" style={styles.habitName}>
          {habit.name}
        </ThemedText>
        <ThemedView style={styles.actions}>
          <TouchableOpacity onPress={() => onEdit(habit)} style={styles.editButton}>
            <ThemedText style={styles.editText}>Edit</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleDelete} style={styles.deleteButton}>
            <ThemedText style={styles.deleteText}>Delete</ThemedText>
          </TouchableOpacity>
        </ThemedView>
      </ThemedView>
      
      {habit.description && (
        <ThemedText style={styles.description}>
          {habit.description}
        </ThemedText>
      )}
      
      <ThemedView style={styles.stats}>
        <ThemedText style={styles.streak}>
          🔥 {streak} day streak
        </ThemedText>
        <ThemedText style={styles.total}>
          ✅ {habit.completedDates.length} total completions
        </ThemedText>
      </ThemedView>
      
      <TouchableOpacity 
        style={[
          styles.completeButton, 
          isCompletedToday && styles.completedButton
        ]} 
        onPress={handleToggle}
      >
        <ThemedText style={[
          styles.completeButtonText,
          isCompletedToday && styles.completedButtonText
        ]}>
          {isCompletedToday ? '✅ Completed Today' : '⭕ Mark Complete'}
        </ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  habitName: {
    flex: 1,
    marginRight: 8,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  editButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: '#007AFF',
    borderRadius: 6,
  },
  editText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  deleteButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: '#FF3B30',
    borderRadius: 6,
  },
  deleteText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  description: {
    marginBottom: 12,
    opacity: 0.7,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  streak: {
    fontSize: 14,
    fontWeight: '600',
  },
  total: {
    fontSize: 14,
    opacity: 0.7,
  },
  completeButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    alignItems: 'center',
  },
  completedButton: {
    backgroundColor: '#4CAF50',
  },
  completeButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  completedButtonText: {
    color: 'white',
  },
});
