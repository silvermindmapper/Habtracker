import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Habit } from '@/types/habit';
import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';

interface HabitHistoryProps {
  habit: Habit;
}

export const HabitHistory: React.FC<HabitHistoryProps> = ({ habit }) => {
  const getLastNDays = (n: number) => {
    const days = [];
    const today = new Date();
    
    for (let i = n - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      days.push(date.toISOString().split('T')[0]);
    }
    
    return days;
  };

  const last30Days = getLastNDays(30);
  const completedDates = new Set(habit.completedDates);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      weekday: 'short'
    });
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="subtitle" style={styles.title}>
        {habit.name} - Last 30 Days
      </ThemedText>
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <ThemedView style={styles.calendar}>
          {last30Days.map((date, index) => {
            const isCompleted = completedDates.has(date);
            const isToday = date === new Date().toISOString().split('T')[0];
            
            return (
              <ThemedView 
                key={date} 
                style={[
                  styles.day,
                  isCompleted && styles.completedDay,
                  isToday && styles.todayDay
                ]}
              >
                <ThemedText style={[
                  styles.dayText,
                  isCompleted && styles.completedText,
                  isToday && styles.todayText
                ]}>
                  {isCompleted ? '✅' : '⭕'}
                </ThemedText>
                <ThemedText style={[
                  styles.dateText,
                  isToday && styles.todayDateText
                ]}>
                  {formatDate(date)}
                </ThemedText>
              </ThemedView>
            );
          })}
        </ThemedView>
      </ScrollView>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    marginBottom: 16,
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
  },
  calendar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 8,
  },
  day: {
    width: '18%',
    aspectRatio: 1,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
  },
  completedDay: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  todayDay: {
    borderColor: '#007AFF',
    borderWidth: 2,
  },
  dayText: {
    fontSize: 16,
    marginBottom: 2,
  },
  completedText: {
    color: 'white',
  },
  todayText: {
    fontSize: 18,
  },
  dateText: {
    fontSize: 8,
    textAlign: 'center',
    opacity: 0.7,
  },
  todayDateText: {
    fontWeight: '600',
    opacity: 1,
  },
});
