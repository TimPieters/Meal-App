import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import PagerView from 'react-native-pager-view';
import LottieView from 'lottie-react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, OnboardingPage } from '../types';
import { GradientBackground, StandardButton } from '../components';
import { Colors, Typography } from '../constants';

const { width } = Dimensions.get('window');

const pages: OnboardingPage[] = [
  {
    title: 'Take a picture of your Fridge',
    description: 'Open your fridge, and snap a picture of its contents.',
    animation: require('../assets/animations/camera_animation.json'),
  },
  {
    title: 'Let AI generate Meals',
    description: 'Using advanced AI, we\'ll analyze your ingredients and suggest delicious recipes.',
    animation: require('../assets/animations/generate_meals_animation.json'),
  },
  {
    title: 'Start Cooking!',
    description: 'Pick a recipe and follow our step-by-step cooking guide.',
    animation: require('../assets/animations/cooking_animation.json'),
  },
];

interface Props {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Onboarding'>;
}

export const OnboardingScreen: React.FC<Props> = ({ navigation }) => {
  const pagerRef = useRef<PagerView>(null);
  const [currentPage, setCurrentPage] = useState(0);

  const handleNext = () => {
    if (currentPage < pages.length - 1) {
      pagerRef.current?.setPage(currentPage + 1);
    } else {
      navigation.replace('Camera');
    }
  };

  const handleBack = () => {
    if (currentPage > 0) {
      pagerRef.current?.setPage(currentPage - 1);
    }
  };

  const handleSkip = () => {
    navigation.replace('Camera');
  };

  return (
    <GradientBackground>
      <View style={styles.container}>
        {/* Skip button */}
        <View style={styles.skipContainer}>
          <StandardButton
            title="Skip"
            onPress={handleSkip}
            variant="outline"
            size="small"
          />
        </View>

        {/* Pager */}
        <PagerView
          ref={pagerRef}
          style={styles.pager}
          initialPage={0}
          onPageSelected={(e) => setCurrentPage(e.nativeEvent.position)}
        >
          {pages.map((page, index) => (
            <View key={index} style={styles.page}>
              <View style={styles.animationContainer}>
                <LottieView
                  source={page.animation}
                  autoPlay
                  loop
                  style={styles.animation}
                />
              </View>

              <Text style={styles.title}>{page.title}</Text>
              <Text style={styles.description}>{page.description}</Text>
            </View>
          ))}
        </PagerView>

        {/* Page indicator */}
        <View style={styles.indicatorContainer}>
          {pages.map((_, index) => (
            <View
              key={index}
              style={[
                styles.indicator,
                index === currentPage && styles.indicatorActive,
              ]}
            />
          ))}
        </View>

        {/* Navigation buttons */}
        <View style={styles.buttonContainer}>
          <View style={styles.buttonWrapper}>
            {currentPage > 0 && (
              <StandardButton
                title="Back"
                onPress={handleBack}
                variant="outline"
              />
            )}
          </View>

          <View style={styles.buttonWrapper}>
            <StandardButton
              title={currentPage === pages.length - 1 ? 'Get Started' : 'Next'}
              onPress={handleNext}
            />
          </View>
        </View>
      </View>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  skipContainer: {
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  pager: {
    flex: 1,
  },
  page: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  animationContainer: {
    width: width * 0.7,
    height: width * 0.7,
    marginBottom: 32,
  },
  animation: {
    width: '100%',
    height: '100%',
  },
  title: {
    ...Typography.h2,
    color: Colors.white,
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    ...Typography.body,
    color: Colors.text.secondary,
    textAlign: 'center',
    paddingHorizontal: 16,
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 24,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.cardBackground,
  },
  indicatorActive: {
    backgroundColor: Colors.accent,
    width: 24,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingBottom: 24,
    gap: 16,
  },
  buttonWrapper: {
    flex: 1,
  },
});
