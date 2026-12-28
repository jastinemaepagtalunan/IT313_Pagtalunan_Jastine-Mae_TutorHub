
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import SessionsScreen from './SessionsScreen';
import MyBookingsScreen from './MyBookingsScreen';
import ProfileScreen from './ProfileScreen';

import type { TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();

export default function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1E3A8A',
        },
        headerTintColor: '#FFFFFF',
        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#64748B',
      }}
    >
      <Tab.Screen
        name="Sessions"
        component={SessionsScreen}
        options={{ title: 'Tutoring Sessions' }}
      />

      <Tab.Screen
        name="MyBookings"
        component={MyBookingsScreen}
        options={{ title: 'My Bookings' }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'My Profile' }}
      />
    </Tab.Navigator>
  );
}
