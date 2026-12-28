
import React, {
  useCallback,
  useMemo,
  useState,
} from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
} from 'react-native';

import {
  useFocusEffect,
  useNavigation,
} from '@react-navigation/native';

import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import FilterChip from './FilterChip';
import SessionCard from './SessionCard';
import { sessions } from './sessions';
import { bookings } from './bookings';
import { filterSessions } from './filterSessions';

import type { Category } from './tutoring';
import type { RootStackParamList } from './types';

type NavigationProp =
  NativeStackNavigationProp<RootStackParamList>;

const categories: Array<Category | 'All'> = [
  'All',
  'Programming',
  'Math',
  'Science',
  'Languages',
  'Business',
];

export default function SessionsScreen() {
  const navigation = useNavigation<NavigationProp>();

  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<Category | 'All'>('All');

  const [bookingRefresh, setBookingRefresh] = useState(0);

  useFocusEffect(
    useCallback(() => {
      setBookingRefresh((current) => current + 1);
    }, [])
  );

  const filteredSessions = useMemo(
    () =>
      filterSessions(
        sessions,
        searchText,
        selectedCategory
      ),
    [searchText, selectedCategory]
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Available Tutoring Sessions
      </Text>

      <TextInput
        style={styles.search}
        placeholder="Search subject or tutor..."
        value={searchText}
        onChangeText={setSearchText}
      />

      <FlatList
        horizontal
        data={categories}
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        style={styles.categories}
        renderItem={({ item }) => (
          <FilterChip
            label={item}
            selected={selectedCategory === item}
            onPress={() => setSelectedCategory(item)}
          />
        )}
      />

      <Text style={styles.count}>
        {filteredSessions.length} sessions available
      </Text>

      <FlatList
        data={filteredSessions}
        keyExtractor={(item) => String(item.id)}
        extraData={bookingRefresh}
        renderItem={({ item }) => {
          const isBooked = bookings.some(
            (booking) => booking.session_id === item.id
          );

          return (
            <SessionCard
              session={item}
              booked={isBooked}
              onPress={() =>
                navigation.navigate('SessionDetails', {
                  sessionId: item.id,
                })
              }
            />
          );
        }}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No tutoring sessions found.
          </Text>
        }
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  heading: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#0F172A',
    margin: 16,
  },
  search: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    padding: 13,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  categories: {
    maxHeight: 55,
    marginTop: 8,
    marginLeft: 12,
  },
  count: {
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 5,
    color: '#64748B',
    fontWeight: '600',
  },
  listContent: {
    paddingBottom: 20,
  },
  empty: {
    textAlign: 'center',
    marginTop: 40,
    color: '#64748B',
  },
});
