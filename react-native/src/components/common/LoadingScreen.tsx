import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import LottieView from 'lottie-react-native';
import { GradientBackground } from './GradientBackground';
import { Colors, Typography, Config } from '../../constants';

interface Props {
  type: 'ingredients' | 'recipes';
}

export const LoadingScreen: React.FC<Props> = ({ type }) => {
  const messages =
    type === 'ingredients'
      ? Config.INGREDIENT_LOADING_MESSAGES
      : Config.RECIPE_LOADING_MESSAGES;

  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const fadeAnim = React.useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      // Fade out
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start(() => {
        // Change message
        setCurrentMessageIndex((prev) => (prev + 1) % messages.length);

        // Fade in
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }).start();
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [messages.length, fadeAnim]);

  // Select animation based on type
  const animationSource =
    type === 'ingredients'
      ? require('../../assets/animations/camera_animation.json')
      : require('../../assets/animations/generate_meals_animation.json');

  return (
    <GradientBackground>
      <View style={styles.container}>
        <View style={styles.animationContainer}>
          <LottieView
            source={animationSource}
            autoPlay
            loop
            style={styles.animation}
          />
        </View>

        <Animated.View style={[styles.messageContainer, { opacity: fadeAnim }]}>
          <Text style={styles.message}>{messages[currentMessageIndex]}</Text>
        </Animated.View>

        <View style={styles.dotsContainer}>
          {[0, 1, 2].map((i) => (
            <LoadingDot key={i} delay={i * 200} />
          ))}
        </View>
      </View>
    </GradientBackground>
  );
};

// Animated loading dot component
const LoadingDot: React.FC<{ delay: number }> = ({ delay }) => {
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(scaleAnim, {
          toValue: 1.5,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();

    return () => animation.stop();
  }, [delay, scaleAnim]);

  return (
    <Animated.View
      style={[
        styles.dot,
        {
          transform: [{ scale: scaleAnim }],
        },
      ]}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  animationContainer: {
    width: 250,
    height: 250,
    marginBottom: 32,
  },
  animation: {
    width: '100%',
    height: '100%',
  },
  messageContainer: {
    minHeight: 60,
    justifyContent: 'center',
  },
  message: {
    ...Typography.h3,
    color: Colors.white,
    textAlign: 'center',
  },
  dotsContainer: {
    flexDirection: 'row',
    marginTop: 24,
    gap: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.accent,
  },
});
