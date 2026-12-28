
import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
  Linking,
  ActivityIndicator,
} from 'react-native';

import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';

import { supabase } from './supabase';
import { useAuth } from './AuthContext';
import { bookings } from './bookings';

const PHOTO_KEY = 'tutorhub:profile-photo:v1';

type CameraStatus = 'unknown' | 'granted' | 'denied' | 'blocked';

export default function ProfileScreen() {
  const { session } = useAuth();

  const [photo, setPhoto] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const [bookingCount, setBookingCount] = useState(0);
  const [checkedInCount, setCheckedInCount] = useState(0);

  const [cameraStatus, setCameraStatus] =
    useState<CameraStatus>('unknown');

  const email = session?.user?.email ?? 'No email available';

  // Load saved photo and current camera permission status
  useEffect(() => {
    async function loadProfile() {
      try {
        const savedPhoto = await AsyncStorage.getItem(PHOTO_KEY);
        setPhoto(savedPhoto);

        const permission =
          await ImagePicker.getCameraPermissionsAsync();

        if (permission.granted) {
          setCameraStatus('granted');
        } else if (!permission.canAskAgain) {
          setCameraStatus('blocked');
        } else if (permission.status === 'denied') {
          setCameraStatus('denied');
        } else {
          setCameraStatus('unknown');
        }
      } catch (error) {
        console.log('Profile loading error:', error);
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, []);

  // Refresh booking counts when Profile screen is focused
  useFocusEffect(
    useCallback(() => {
      setBookingCount(bookings.length);

      setCheckedInCount(
        bookings.filter((booking) => booking.checked_in).length
      );
    }, [])
  );

  // Save profile photo
  async function savePhoto(uri: string) {
    try {
      await AsyncStorage.setItem(PHOTO_KEY, uri);
      setPhoto(uri);
    } catch (error) {
      Alert.alert('Error', 'Unable to save your profile photo.');
    }
  }

  // Choose photo from gallery
  async function choosePhoto() {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (result.canceled) {
        return;
      }

      if (result.assets.length > 0) {
        await savePhoto(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Unable to open your photo library.');
    }
  }

  // Take photo using camera
  async function takePhoto() {
    try {
      const permission =
        await ImagePicker.requestCameraPermissionsAsync();

      if (permission.granted) {
        setCameraStatus('granted');
      } else if (!permission.canAskAgain) {
        setCameraStatus('blocked');
        return;
      } else {
        setCameraStatus('denied');

        Alert.alert(
          'Camera Permission',
          'Please allow camera access to take your profile photo.'
        );
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (result.canceled) {
        return;
      }

      if (result.assets.length > 0) {
        await savePhoto(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Unable to open the camera.');
    }
  }

  // Open phone settings
  async function openSettings() {
    await Linking.openSettings();
  }

  // Log out
  function handleLogout() {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: async () => {
            const { error } = await supabase.auth.signOut();

            if (error) {
              Alert.alert(
                'Error',
                'Unable to log out. Please try again.'
              );
            }
          },
        },
      ]
    );
  }

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#21166B" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      {/* Profile Content */}
      <View style={styles.content}>
        {/* Profile Photo */}
        <View style={styles.photoContainer}>
          {photo ? (
            <Image
              source={{ uri: photo }}
              style={styles.profilePhoto}
            />
          ) : (
            <View style={styles.noPhoto}>
              <Text style={styles.noPhotoText}>No photo</Text>
            </View>
          )}
        </View>

        {/* Email */}
        <Text style={styles.email}>{email}</Text>

        {/* Booking Count - No Boxes */}
        <Text style={styles.bookingInfo}>
          {bookingCount} bookings · {checkedInCount} checked-in
        </Text>

        {/* Photo Buttons */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.chooseButton}
            onPress={choosePhoto}
          >
            <Text style={styles.chooseButtonText}>
              Choose photo
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.takeButton}
            onPress={takePhoto}
          >
            <Text style={styles.takeButtonText}>
              Take photo
            </Text>
          </TouchableOpacity>
        </View>

        {/* Camera Permission Information */}
        <View style={styles.permissionBox}>
          <Text style={styles.permissionTitle}>
            Camera permission
          </Text>

          {cameraStatus === 'unknown' && (
            <Text style={styles.permissionText}>
              Not requested yet. Tap Take photo to allow camera access.
            </Text>
          )}

          {cameraStatus === 'granted' && (
            <Text style={styles.permissionText}>
              Granted. Camera access is allowed.
            </Text>
          )}

          {cameraStatus === 'denied' && (
            <Text style={styles.permissionText}>
              Denied. Allow camera access when prompted.
            </Text>
          )}

          {cameraStatus === 'blocked' && (
            <>
              <Text style={styles.permissionText}>
                Blocked. Open Settings to allow it.
              </Text>

              <TouchableOpacity onPress={openSettings}>
                <Text style={styles.settingsText}>
                  Open Settings
                </Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        {/* Log Out */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Text style={styles.logoutText}>Log out</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F4F9',
  },

  header: {
    height: 65,
    backgroundColor: '#21166B',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 65,
  },

  photoContainer: {
    width: 125,
    height: 125,
    borderRadius: 65,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5C94B',
    marginBottom: 22,
  },

  profilePhoto: {
    width: '100%',
    height: '100%',
  },

  noPhoto: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  noPhotoText: {
    color: '#777777',
    fontSize: 13,
  },

  email: {
    color: '#21166B',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  bookingInfo: {
    color: '#777777',
    fontSize: 12,
    marginBottom: 25,
  },

  buttonRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
    marginBottom: 15,
  },

  chooseButton: {
    flex: 1,
    backgroundColor: '#21166B',
    paddingVertical: 13,
    borderRadius: 8,
    alignItems: 'center',
  },

  chooseButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },

  takeButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#21166B',
    paddingVertical: 13,
    borderRadius: 8,
    alignItems: 'center',
  },

  takeButtonText: {
    color: '#21166B',
    fontSize: 12,
    fontWeight: 'bold',
  },

  permissionBox: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 14,
    marginTop: 5,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  permissionTitle: {
    color: '#21166B',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 5,
  },

  permissionText: {
    color: '#555555',
    fontSize: 12,
  },

  settingsText: {
    color: '#21166B',
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 8,
  },

  logoutButton: {
    padding: 12,
    marginTop: 10,
  },

  logoutText: {
    color: '#DC2626',
    fontWeight: 'bold',
    fontSize: 14,
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
