
import React from 'react';

import {
  View,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AppTabs from './AppTabs';
import AuthScreen from './AuthScreen';
import SessionDetailsScreen from './SessionDetailsScreen';
import BookSessionScreen from './BookSessionScreen';

import { useAuth } from './AuthContext';

import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  return (
    <Stack.Navigator>
      {!session ? (
        <Stack.Screen
          name="Auth"
          component={AuthScreen}
          options={{ headerShown: false }}
        />
      ) : (
        <>
          <Stack.Screen
            name="MainTabs"
            component={AppTabs}
            options={{ headerShown: false }}
          />

          <Stack.Screen
            name="SessionDetails"
            component={SessionDetailsScreen}
            options={{ title: 'Session Details' }}
          />

          <Stack.Screen
            name="BookSession"
            component={BookSessionScreen}
            options={{
              title: 'Book Session',
              presentation: 'modal',
            }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
});
