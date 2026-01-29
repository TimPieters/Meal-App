import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, Alert, Image } from 'react-native';
import { Camera, CameraType } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { useAppStore } from '../store';
import {
  GradientBackground,
  TopBar,
  StandardButton,
  SegmentedProgressBar,
} from '../components';
import { Colors, Typography } from '../constants';

interface Props {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Camera'>;
}

export const CameraScreen: React.FC<Props> = ({ navigation }) => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const cameraRef = useRef<Camera>(null);
  const setImageUri = useAppStore((state) => state.setImageUri);

  React.useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const handleCapture = async () => {
    if (cameraRef.current && cameraReady) {
      try {
        const photo = await cameraRef.current.takePictureAsync({
          quality: 0.8,
          base64: false,
        });
        setImageUri(photo.uri);
        navigation.navigate('ImagePreview');
      } catch (error) {
        Alert.alert('Error', 'Failed to capture photo. Please try again.');
      }
    }
  };

  const handlePickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setImageUri(result.assets[0].uri);
      navigation.navigate('ImagePreview');
    }
  };

  if (hasPermission === null) {
    return (
      <GradientBackground>
        <View style={styles.centered}>
          <Text style={styles.text}>Requesting camera permission...</Text>
        </View>
      </GradientBackground>
    );
  }

  if (hasPermission === false) {
    return (
      <GradientBackground>
        <View style={styles.centered}>
          <Text style={styles.text}>Camera permission denied</Text>
          <Text style={styles.subText}>
            Please enable camera access in your device settings.
          </Text>
          <StandardButton
            title="Pick from Gallery"
            onPress={handlePickImage}
            style={{ marginTop: 24 }}
          />
        </View>
      </GradientBackground>
    );
  }

  return (
    <GradientBackground>
      <TopBar showBackButton showProfileImage />
      <SegmentedProgressBar currentStep={0} totalSteps={3} />

      <View style={styles.content}>
        <Text style={styles.title}>Take a Photo of Your Fridge</Text>
        <Text style={styles.subtitle}>
          Make sure all ingredients are visible
        </Text>

        <View style={styles.cameraContainer}>
          <Camera
            ref={cameraRef}
            style={styles.camera}
            type={CameraType.back}
            onCameraReady={() => setCameraReady(true)}
          />
          <View style={styles.cameraOverlay}>
            <View style={styles.corner} />
          </View>
        </View>

        <View style={styles.buttonRow}>
          <StandardButton
            title="Gallery"
            onPress={handlePickImage}
            variant="outline"
            size="medium"
          />
          <StandardButton
            title="Capture"
            onPress={handleCapture}
            disabled={!cameraReady}
            size="large"
          />
        </View>
      </View>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  text: {
    ...Typography.body,
    color: Colors.white,
    textAlign: 'center',
  },
  subText: {
    ...Typography.bodySmall,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginTop: 8,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  title: {
    ...Typography.h3,
    color: Colors.white,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginBottom: 24,
  },
  cameraContainer: {
    flex: 1,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: Colors.black,
  },
  camera: {
    flex: 1,
  },
  cameraOverlay: {
    ...StyleSheet.absoluteFillObject,
    borderWidth: 3,
    borderColor: Colors.accent,
    borderRadius: 24,
    pointerEvents: 'none',
  },
  corner: {
    // Placeholder for corner guides
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    marginTop: 24,
  },
});
