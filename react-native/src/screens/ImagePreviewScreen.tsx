import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { useAppStore } from '../store';
import { analyzeImage } from '../services';
import {
  GradientBackground,
  TopBar,
  StandardButton,
  SegmentedProgressBar,
  LoadingScreen,
} from '../components';
import { Colors, Typography } from '../constants';

// TODO: Move to environment variable
const API_KEY = 'your-api-key-here';

interface Props {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ImagePreview'>;
}

export const ImagePreviewScreen: React.FC<Props> = ({ navigation }) => {
  const imageUri = useAppStore((state) => state.imageUri);
  const setIngredients = useAppStore((state) => state.setIngredients);
  const isDetecting = useAppStore((state) => state.isDetectingIngredients);
  const setIsDetecting = useAppStore((state) => state.setIsDetectingIngredients);

  const handleSubmit = async () => {
    if (!imageUri) {
      Alert.alert('Error', 'No image selected');
      return;
    }

    setIsDetecting(true);

    try {
      const detectedIngredients = await analyzeImage(imageUri, API_KEY);

      if (detectedIngredients.length === 0) {
        Alert.alert(
          'No Ingredients Found',
          'We couldn\'t detect any ingredients. Please try with a clearer photo.',
          [
            { text: 'Try Again', onPress: () => navigation.goBack() },
            { text: 'Add Manually', onPress: () => navigation.navigate('Ingredient') },
          ]
        );
      } else {
        setIngredients(detectedIngredients);
        navigation.navigate('Ingredient');
      }
    } catch (error) {
      Alert.alert(
        'Analysis Failed',
        'Failed to analyze the image. Please check your internet connection and try again.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsDetecting(false);
    }
  };

  const handleRetake = () => {
    navigation.goBack();
  };

  if (isDetecting) {
    return <LoadingScreen type="ingredients" />;
  }

  return (
    <GradientBackground>
      <TopBar showBackButton />
      <SegmentedProgressBar currentStep={1} totalSteps={3} />

      <View style={styles.content}>
        <Text style={styles.title}>Preview Your Photo</Text>
        <Text style={styles.subtitle}>
          Make sure the image is clear and ingredients are visible
        </Text>

        <View style={styles.imageContainer}>
          {imageUri ? (
            <Image
              source={{ uri: imageUri }}
              style={styles.image}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.placeholder}>
              <Text style={styles.placeholderText}>No image selected</Text>
            </View>
          )}
        </View>

        <View style={styles.buttonContainer}>
          <StandardButton
            title="Retake"
            onPress={handleRetake}
            variant="outline"
          />
          <StandardButton
            title="Analyze Ingredients"
            onPress={handleSubmit}
            disabled={!imageUri}
          />
        </View>
      </View>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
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
  imageContainer: {
    flex: 1,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: Colors.cardBackground,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    ...Typography.body,
    color: Colors.text.tertiary,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 24,
  },
});
