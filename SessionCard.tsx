
import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Platform,
} from 'react-native';

import type { TutorSession } from './tutoring';

type SessionCardProps = {
  session: TutorSession;
  booked?: boolean;
  onPress: () => void;
};

export default function SessionCard({
  session,
  booked = false,
  onPress,
}: SessionCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        booked && styles.bookedCard,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.header}>
        <View
          style={[
            styles.circle,
            { backgroundColor: session.color },
          ]}
        />

        <View style={styles.titleContainer}>
          <Text style={styles.subject}>{session.subject}</Text>
          <Text style={styles.tutor}>{session.tutor}</Text>
        </View>

        {booked && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>BOOKED</Text>
          </View>
        )}
      </View>

      <Text style={styles.category}>{session.category}</Text>

      <Text style={styles.description} numberOfLines={2}>
        {session.description}
      </Text>

      <Text style={styles.schedule}>
        {session.day} | {session.start_time} - {session.end_time}
      </Text>

      <Text style={styles.room}>{session.room}</Text>

      <Text style={styles.seats}>
        Available seats: {session.seats}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    ...Platform.select({
      android: {
        elevation: 3,
      },
      ios: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      default: {},
    }),
  },
  bookedCard: {
    backgroundColor: '#F0FDF4',
    borderColor: '#16A34A',
    borderWidth: 2,
  },
  pressed: {
    opacity: 0.8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  circle: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 10,
  },
  titleContainer: {
    flex: 1,
  },
  subject: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  tutor: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 3,
  },
  badge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#86EFAC',
  },
  badgeText: {
    color: '#166534',
    fontSize: 11,
    fontWeight: 'bold',
  },
  category: {
    color: '#2563EB',
    fontWeight: '600',
    marginTop: 12,
  },
  description: {
    color: '#475569',
    fontSize: 13,
    marginTop: 7,
    lineHeight: 19,
  },
  schedule: {
    color: '#0F172A',
    fontWeight: '600',
    marginTop: 12,
  },
  room: {
    color: '#64748B',
    marginTop: 5,
  },
  seats: {
    color: '#64748B',
    marginTop: 5,
    fontSize: 12,
  },
});
