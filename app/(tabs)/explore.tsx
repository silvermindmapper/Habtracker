import { HabitHistory } from '@/components/HabitHistory';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useHabits } from '@/context/HabitContext';
import { Habit } from '@/types/habit';
import React, { useState } from 'react';
import { Modal, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

export default function HistoryScreen() {
  const { habits } = useHabits();
  const [selectedHabit, setSelectedHabit] = useState<Habit | null>(null);

  const handleSelectHabit = (habit: Habit) => {
    setSelectedHabit(habit);
  };

  const handleCloseHistory = () => {
    setSelectedHabit(null);
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.title}>
          Habit History
        </ThemedText>
      </ThemedView>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {habits.length === 0 ? (
          <ThemedView style={styles.emptyState}>
            <ThemedText style={styles.emptyText}>
              No habits to show history for. Add some habits first!
            </ThemedText>
          </ThemedView>
        ) : (
          habits.map(habit => (
            <TouchableOpacity 
              key={habit.id} 
              style={styles.habitItem}
              onPress={() => handleSelectHabit(habit)}
            >
              <ThemedView style={styles.habitContent}>
                <ThemedText type="subtitle" style={styles.habitName}>
                  {habit.name}
                </ThemedText>
                <ThemedText style={styles.habitStats}>
                  🔥 {habit.completedDates.length} completions
                </ThemedText>
                <ThemedText style={styles.tapHint}>
                  Tap to view history →
                </ThemedText>
              </ThemedView>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      <Modal
        visible={selectedHabit !== null}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        {selectedHabit && (
          <ThemedView style={styles.modalContainer}>
            <ThemedView style={styles.modalHeader}>
              <TouchableOpacity onPress={handleCloseHistory} style={styles.closeButton}>
                <ThemedText style={styles.closeButtonText}>Close</ThemedText>
              </TouchableOpacity>
            </ThemedView>
            <HabitHistory habit={selectedHabit} />
          </ThemedView>
        )}
      </Modal>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 18,
    textAlign: 'center',
    opacity: 0.6,
  },
  habitItem: {
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 12,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  habitContent: {
    padding: 16,
  },
  habitName: {
    marginBottom: 8,
  },
  habitStats: {
    marginBottom: 4,
    opacity: 0.7,
  },
  tapHint: {
    fontSize: 12,
    opacity: 0.5,
    fontStyle: 'italic',
  },
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  closeButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  closeButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});