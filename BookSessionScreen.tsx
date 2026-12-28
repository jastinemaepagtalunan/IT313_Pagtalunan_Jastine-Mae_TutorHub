
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';

import FormField from './FormField';
import PrimaryButton from './PrimaryButton';
import { sessions } from './sessions';
import { addBooking, isSessionBooked } from './bookings';

type Props = {
  route: {
    params: {
      sessionId: number;
    };
  };
};

export default function BookSessionScreen({ route }: Props) {
  const navigation = useNavigation<any>();

  const session = sessions.find(
    (item) => item.id === route.params.sessionId
  );

  const [studentId, setStudentId] = useState('');
  const [topic, setTopic] = useState('');
  const [studentIdError, setStudentIdError] = useState('');
  const [topicError, setTopicError] = useState('');

  const handleBooking = () => {
    const validId = /^\d{10}$/.test(studentId);
    const validTopic = topic.trim().length >= 5;

    setStudentIdError(
      validId ? '' : 'Student ID must contain exactly 10 digits.'
    );

    setTopicError(
      validTopic ? '' : 'Topic must contain at least 5 characters.'
    );

    if (!validId || !validTopic) {
      return;
    }

    if (!session) {
      Alert.alert('Error', 'Session not found.');
      return;
    }

    if (isSessionBooked(session.id)) {
      Alert.alert(
        'Already Booked',
        'You have already booked this tutoring session.'
      );
      return;
    }

    const bookingAdded = addBooking({
      id: Date.now(),
      user_id: `student-${studentId}`,
      session_id: session.id,
      student_id: studentId,
      topic: topic.trim(),
      checked_in: false,
      created_at: new Date().toISOString(),
    });

    if (!bookingAdded) {
      Alert.alert(
        'Already Booked',
        'This tutoring session is already in your bookings.'
      );
      return;
    }

    Alert.alert(
      'Booking Submitted',
      `Your booking for ${session.subject} has been added successfully.`,
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  if (!session) {
    return (
      <View style={styles.container}>
        <Text style={styles.notFound}>
          Session not found.
        </Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>
          Book a Session
        </Text>

        <Text style={styles.subject}>
          {session.subject}
        </Text>

        <Text style={styles.tutor}>
          Tutor: {session.tutor}
        </Text>

        <FormField
          label="Student ID"
          value={studentId}
          onChangeText={(value: string) => {
            setStudentId(
              value.replace(/\D/g, '').slice(0, 10)
            );
            setStudentIdError('');
          }}
          placeholder="Enter your 10-digit student ID"
          keyboardType="number-pad"
          error={studentIdError}
        />

        <FormField
          label="Topic to Study"
          value={topic}
          onChangeText={(value: string) => {
            setTopic(value);
            setTopicError('');
          }}
          placeholder="What topic do you need help with?"
          error={topicError}
        />

        <PrimaryButton
          title="Submit Booking"
          onPress={handleBooking}
        />

        <Text
          style={styles.cancelButton}
          onPress={() => navigation.goBack()}
        >
          Cancel Booking
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 20,
    flexGrow: 1,
  },
  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#142B4A',
    marginBottom: 15,
  },
  subject: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#142B4A',
    marginBottom: 6,
  },
  tutor: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 25,
  },
  notFound: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 30,
  },
  cancelButton: {
    color: '#DC2626',
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '600',
    marginTop: 18,
    padding: 10,
  },
});
