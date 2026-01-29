import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Animated,
} from 'react-native';
import PagerView from 'react-native-pager-view';
import LottieView from 'lottie-react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';
import { useAppStore } from '../store';
import {
  GradientBackground,
  TopBar,
  StandardButton,
} from '../components';
import { Colors, Typography } from '../constants';

const { width } = Dimensions.get('window');

interface Props {
  navigation: NativeStackNavigationProp<RootStackParamList, 'CookAlong'>;
  route: RouteProp<RootStackParamList, 'CookAlong'>;
}

export const CookAlongScreen: React.FC<Props> = ({ navigation, route }) => {
  const { recipeIndex } = route.params;
  const recipes = useAppStore((state) => state.recipes);
  const recipe = recipes[recipeIndex];

  const pagerRef = useRef<PagerView>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Extract time from step text (e.g., "5 minutes" -> 300 seconds)
  const extractTimeFromStep = (stepText: string): number => {
    const match = stepText.match(/(\d+)\s*minute/i);
    if (match) {
      return parseInt(match[1], 10) * 60;
    }
    return 0;
  };

  // Update timer when step changes
  useEffect(() => {
    if (recipe?.instructions[currentStep]) {
      const stepTime = extractTimeFromStep(recipe.instructions[currentStep].step);
      setTimerSeconds(stepTime);
      setIsTimerRunning(false);
    }
  }, [currentStep, recipe]);

  // Timer logic
  useEffect(() => {
    if (isTimerRunning && timerSeconds > 0) {
      timerRef.current = setInterval(() => {
        setTimerSeconds((prev) => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isTimerRunning]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => {
    setIsTimerRunning(!isTimerRunning);
  };

  const resetTimer = () => {
    if (recipe?.instructions[currentStep]) {
      const stepTime = extractTimeFromStep(recipe.instructions[currentStep].step);
      setTimerSeconds(stepTime);
      setIsTimerRunning(false);
    }
  };

  const handleNext = () => {
    if (currentStep < (recipe?.instructions.length || 0) - 1) {
      pagerRef.current?.setPage(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      pagerRef.current?.setPage(currentStep - 1);
    }
  };

  const handleFinish = () => {
    navigation.popToTop();
  };

  if (!recipe) {
    return (
      <GradientBackground>
        <TopBar showBackButton title="Cook Along" />
        <View style={styles.centered}>
          <Text style={styles.errorText}>Recipe not found</Text>
        </View>
      </GradientBackground>
    );
  }

  const isLastStep = currentStep === recipe.instructions.length - 1;

  return (
    <GradientBackground>
      <TopBar showBackButton title={recipe.name} />

      {/* Progress indicator */}
      <View style={styles.progressContainer}>
        <Text style={styles.progressText}>
          Step {currentStep + 1} of {recipe.instructions.length}
        </Text>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${((currentStep + 1) / recipe.instructions.length) * 100}%`,
              },
            ]}
          />
        </View>
      </View>

      {/* Steps Pager */}
      <PagerView
        ref={pagerRef}
        style={styles.pager}
        initialPage={0}
        onPageSelected={(e) => setCurrentStep(e.nativeEvent.position)}
      >
        {recipe.instructions.map((instruction, index) => (
          <View key={index} style={styles.stepPage}>
            {/* Animation placeholder */}
            <View style={styles.animationContainer}>
              <LottieView
                source={require('../assets/animations/cooking_animation.json')}
                autoPlay
                loop
                style={styles.animation}
              />
            </View>

            {/* Step instruction */}
            <View style={styles.instructionContainer}>
              <Text style={styles.instructionText}>{instruction.step}</Text>
              <Text style={styles.timeEstimate}>{instruction.approximate_time}</Text>
            </View>
          </View>
        ))}
      </PagerView>

      {/* Timer section */}
      {timerSeconds > 0 && (
        <View style={styles.timerSection}>
          <Text style={styles.timerDisplay}>{formatTime(timerSeconds)}</Text>
          <View style={styles.timerButtons}>
            <StandardButton
              title={isTimerRunning ? 'Pause' : 'Start'}
              onPress={toggleTimer}
              size="small"
            />
            <StandardButton
              title="Reset"
              onPress={resetTimer}
              variant="outline"
              size="small"
            />
          </View>
        </View>
      )}

      {/* Navigation buttons */}
      <View style={styles.navContainer}>
        <StandardButton
          title="Previous"
          onPress={handlePrev}
          variant="outline"
          disabled={currentStep === 0}
        />
        {isLastStep ? (
          <StandardButton title="Finish" onPress={handleFinish} />
        ) : (
          <StandardButton title="Next Step" onPress={handleNext} />
        )}
      </View>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    ...Typography.body,
    color: Colors.text.secondary,
  },
  progressContainer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  progressText: {
    ...Typography.caption,
    color: Colors.text.secondary,
    marginBottom: 8,
    textAlign: 'center',
  },
  progressBar: {
    height: 4,
    backgroundColor: Colors.cardBackground,
    borderRadius: 2,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.accent,
    borderRadius: 2,
  },
  pager: {
    flex: 1,
  },
  stepPage: {
    flex: 1,
    padding: 24,
  },
  animationContainer: {
    width: width * 0.5,
    height: width * 0.5,
    alignSelf: 'center',
    marginBottom: 24,
  },
  animation: {
    width: '100%',
    height: '100%',
  },
  instructionContainer: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    padding: 20,
  },
  instructionText: {
    ...Typography.body,
    color: Colors.white,
    lineHeight: 26,
    marginBottom: 12,
  },
  timeEstimate: {
    ...Typography.caption,
    color: Colors.accent,
    fontWeight: '600',
  },
  timerSection: {
    alignItems: 'center',
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.cardBackground,
    marginHorizontal: 24,
  },
  timerDisplay: {
    fontSize: 48,
    fontWeight: 'bold',
    color: Colors.white,
    fontVariant: ['tabular-nums'],
    marginBottom: 16,
  },
  timerButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  navContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 24,
    gap: 16,
  },
});
