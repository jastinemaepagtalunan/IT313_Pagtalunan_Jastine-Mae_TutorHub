
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { sessions } from './sessions';
import PrimaryButton from './PrimaryButton';
import type { RootStackParamList } from './types';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'SessionDetails'
>;

export default function SessionDetailsScreen({
  route,
  navigation,
}: Props) {
  const session = sessions.find(
    (item) => item.id === route.params.sessionId
  );

  if (!session) {
    return (
      <View style={styles.center}>
        <Text>Session not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{session.subject}</Text>

        <Text style={styles.category}>
          {session.category}
        </Text>

        <Text style={styles.description}>
          {session.description}
        </Text>

        <Text style={styles.label}>Tutor</Text>
        <Text style={styles.value}>{session.tutor}</Text>

        <Text style={styles.label}>Schedule</Text>
        <Text style={styles.value}>
          {session.day}, {session.start_time} - {session.end_time}
        </Text>

        <Text style={styles.label}>Room</Text>
        <Text style={styles.value}>{session.room}</Text>

        <Text style={styles.label}>Available seats</Text>
        <Text style={styles.value}>{session.seats}</Text>

        <View style={styles.button}>
          <PrimaryButton
            title="Book This Session"
            onPress={() =>
              navigation.navigate('BookSession', {
                sessionId: session.id,
              })
            }
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  category: {
    color: '#2563EB',
    fontWeight: '600',
    marginTop: 8,
  },
  description: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 23,
    marginTop: 18,
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#64748B',
    marginTop: 15,
  },
  value: {
    fontSize: 15,
    color: '#0F172A',
    marginTop: 5,
  },
  button: {
    marginTop: 30,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
