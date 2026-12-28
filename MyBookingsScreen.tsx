
import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Pressable,
  Alert,
} from 'react-native';

import { useFocusEffect } from '@react-navigation/native';

import {
  bookings,
  cancelBooking,
  checkInBooking,
  type Booking,
} from './bookings';

import { sessions } from './sessions';

export default function MyBookingsScreen() {
  const [myBookings, setMyBookings] = useState<Booking[]>([]);

  const refreshBookings = () => {
    setMyBookings([...bookings]);
  };

  useFocusEffect(
    useCallback(() => {
      refreshBookings();
    }, [])
  );

  const handleCheckIn = (bookingId: number) => {
    const booking = bookings.find(
      (item) => item.id === bookingId
    );

    if (!booking) {
      Alert.alert('Error', 'Booking not found.');
      return;
    }

    if (booking.checked_in) {
      Alert.alert('Already Checked In', 'You have already checked in.');
      return;
    }

    Alert.alert(
      'Confirm Check In',
      'Do you want to check in to this tutoring session?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Confirm',
          onPress: () => {
            checkInBooking(bookingId);
            refreshBookings();

            Alert.alert(
              'Check In Successful',
              'Your attendance has been marked as checked in.'
            );
          },
        },
      ]
    );
  };

  const handleCancel = (bookingId: number) => {
    Alert.alert(
      'Cancel Booking',
      'Are you sure you want to cancel this booking?',
      [
        {
          text: 'No',
          style: 'cancel',
        },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: () => {
            cancelBooking(bookingId);
            refreshBookings();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Bookings</Text>

      <Text style={styles.subtitle}>
        Manage your tutoring sessions here.
      </Text>

      <Text style={styles.count}>
        {myBookings.length} booking(s)
      </Text>

      <FlatList
        data={myBookings}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>📚</Text>

            <Text style={styles.emptyTitle}>
              No bookings yet
            </Text>

            <Text style={styles.emptyText}>
              Your reserved tutoring sessions will appear here.
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          const session = sessions.find(
            (currentSession) =>
              currentSession.id === item.session_id
          );

          return (
            <View style={styles.card}>
              <Text style={styles.subject}>
                {session?.subject ?? 'Session unavailable'}
              </Text>

              <Text style={styles.detail}>
                Student ID: {item.student_id}
              </Text>

              <Text style={styles.detail}>
                Topic: {item.topic}
              </Text>

              <Text style={styles.detail}>
                Tutor: {session?.tutor ?? 'Not available'}
              </Text>

              <View
                style={[
                  styles.status,
                  item.checked_in
                    ? styles.checkedIn
                    : styles.pending,
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    item.checked_in
                      ? styles.checkedInText
                      : styles.pendingText,
                  ]}
                >
                  {item.checked_in ? 'Checked In' : 'Not Checked In'}
                </Text>
              </View>

              {!item.checked_in && (
                <Pressable
                  style={styles.checkInButton}
                  onPress={() => handleCheckIn(item.id)}
                >
                  <Text style={styles.buttonText}>
                    Check In
                  </Text>
                </Pressable>
              )}

              <Pressable
                style={styles.cancelButton}
                onPress={() => handleCancel(item.id)}
              >
                <Text style={styles.cancelText}>
                  Cancel Booking
                </Text>
              </Pressable>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 20,
  },
  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#142B4A',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 6,
  },
  count: {
    fontSize: 14,
    fontWeight: '600',
    color: '#142B4A',
    marginTop: 20,
    marginBottom: 12,
  },
  list: {
    paddingBottom: 20,
    flexGrow: 1,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 14,
    elevation: 2,
  },
  subject: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#142B4A',
    marginBottom: 10,
  },
  detail: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 7,
  },
  status: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 8,
    marginBottom: 12,
  },
  checkedIn: {
    backgroundColor: '#DCFCE7',
  },
  pending: {
    backgroundColor: '#FEF3C7',
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  checkedInText: {
    color: '#15803D',
  },
  pendingText: {
    color: '#B45309',
  },
  checkInButton: {
    backgroundColor: '#2563EB',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  cancelButton: {
    backgroundColor: '#FEE2E2',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  cancelText: {
    color: '#DC2626',
    fontWeight: 'bold',
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  emptyIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#142B4A',
  },
  emptyText: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
  },
});
