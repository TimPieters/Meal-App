import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import {
  OnboardingScreen,
  CameraScreen,
  ImagePreviewScreen,
  IngredientScreen,
  MealScreen,
  RecipeScreen,
  CookAlongScreen,
} from '../screens';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const Navigation: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Onboarding"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: 'transparent' },
        }}
      >
        <Stack.Screen
          name="Onboarding"
          component={OnboardingScreen}
          options={{ animation: 'fade' }}
        />
        <Stack.Screen name="Camera" component={CameraScreen} />
        <Stack.Screen name="ImagePreview" component={ImagePreviewScreen} />
        <Stack.Screen name="Ingredient" component={IngredientScreen} />
        <Stack.Screen name="Meal" component={MealScreen} />
        <Stack.Screen name="Recipe" component={RecipeScreen} />
        <Stack.Screen
          name="CookAlong"
          component={CookAlongScreen}
          options={{ animation: 'slide_from_bottom' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
