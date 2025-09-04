import { LoginScreen } from '@/components/LoginScreen';
import { SignUpScreen } from '@/components/SignUpScreen';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useAuth } from '@/context/AuthContext';
import React, { useState } from 'react';
import { ActivityIndicator, StyleSheet } from 'react-native';

interface AuthWrapperProps {
  children: React.ReactNode;
}

export const AuthWrapper: React.FC<AuthWrapperProps> = ({ children }) => {
  const { user, loading } = useAuth();
  const [isLogin, setIsLogin] = useState(true);

  if (loading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <ThemedText style={styles.loadingText}>Loading...</ThemedText>
      </ThemedView>
    );
  }

  if (!user) {
    return (
      <ThemedView style={styles.authContainer}>
        {isLogin ? (
          <LoginScreen onSwitchToSignUp={() => setIsLogin(false)} />
        ) : (
          <SignUpScreen onSwitchToLogin={() => setIsLogin(true)} />
        )}
      </ThemedView>
    );
  }

  return <>{children}</>;
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    opacity: 0.7,
  },
  authContainer: {
    flex: 1,
  },
});
