# React Native Migration Guide

This comprehensive guide provides everything needed to migrate the Meal-App from Android (Kotlin/Jetpack Compose) to React Native.

## Table of Contents

- [Migration Overview](#migration-overview)
- [Technology Mapping](#technology-mapping)
- [Project Structure](#project-structure)
- [Dependencies & Libraries](#dependencies--libraries)
- [Screen-by-Screen Migration](#screen-by-screen-migration)
- [Component Migration](#component-migration)
- [State Management Migration](#state-management-migration)
- [Navigation Migration](#navigation-migration)
- [API Integration Migration](#api-integration-migration)
- [Asset Migration](#asset-migration)
- [Styling Migration](#styling-migration)
- [Platform-Specific Code](#platform-specific-code)
- [Testing Strategy](#testing-strategy)
- [Migration Checklist](#migration-checklist)

---

## Migration Overview

### Current Stack (Android)

| Layer | Technology |
|-------|------------|
| UI Framework | Jetpack Compose |
| Language | Kotlin 1.9.0 |
| State Management | ViewModel + LiveData |
| Navigation | Navigation Compose |
| Networking | Retrofit + OkHttp |
| Image Loading | Coil |
| Animations | Lottie |
| Camera | CameraX |

### Target Stack (React Native)

| Layer | Recommended Technology |
|-------|----------------------|
| UI Framework | React Native 0.73+ |
| Language | TypeScript |
| State Management | Zustand or Redux Toolkit |
| Navigation | React Navigation 6 |
| Networking | Axios or Fetch |
| Image Loading | React Native Fast Image |
| Animations | Lottie React Native |
| Camera | React Native Vision Camera |

---

## Technology Mapping

### Kotlin to TypeScript

| Kotlin | TypeScript |
|--------|------------|
| `data class` | `interface` / `type` |
| `sealed class` | `union type` |
| `List<T>` | `T[]` |
| `MutableList<T>` | `T[]` |
| `Map<K, V>` | `Record<K, V>` |
| `nullable?` | `T \| null` or `T?` |
| `lateinit var` | Non-null assertion `!` |
| `companion object` | `static` methods |
| `suspend fun` | `async function` |
| `Flow<T>` | `Observable` or `AsyncIterable` |

### Compose to React Native

| Compose | React Native |
|---------|--------------|
| `@Composable` | Functional Component |
| `Column` | `View` with `flexDirection: 'column'` |
| `Row` | `View` with `flexDirection: 'row'` |
| `Box` | `View` |
| `LazyColumn` | `FlatList` |
| `LazyVerticalGrid` | `FlatList` with `numColumns` |
| `Text` | `Text` |
| `Image` | `Image` |
| `Button` | `TouchableOpacity` / `Pressable` |
| `Card` | Custom View with shadow |
| `Modifier` | `StyleSheet` |
| `remember` | `useState` / `useMemo` |
| `LaunchedEffect` | `useEffect` |
| `mutableStateOf` | `useState` |
| `derivedStateOf` | `useMemo` |

---

## Project Structure

### React Native Project Structure

```
MealApp/
├── android/                    # Android native code
├── ios/                       # iOS native code
├── src/
│   ├── app/                   # App entry and navigation
│   │   ├── App.tsx
│   │   └── Navigation.tsx
│   │
│   ├── screens/               # Screen components
│   │   ├── OnboardingScreen.tsx
│   │   ├── CameraScreen.tsx
│   │   ├── ImagePreviewScreen.tsx
│   │   ├── IngredientScreen.tsx
│   │   ├── MealScreen.tsx
│   │   ├── RecipeScreen.tsx
│   │   └── CookAlongScreen.tsx
│   │
│   ├── components/            # Reusable components
│   │   ├── common/
│   │   │   ├── GradientBackground.tsx
│   │   │   ├── StandardButton.tsx
│   │   │   ├── TopBar.tsx
│   │   │   ├── ProgressBar.tsx
│   │   │   └── LoadingScreen.tsx
│   │   ├── ingredient/
│   │   │   ├── IngredientCard.tsx
│   │   │   └── IngredientGrid.tsx
│   │   └── recipe/
│   │       ├── RecipeCard.tsx
│   │       ├── StepCard.tsx
│   │       └── Timer.tsx
│   │
│   ├── store/                 # State management
│   │   ├── index.ts
│   │   ├── useAppStore.ts
│   │   └── slices/
│   │       ├── ingredientSlice.ts
│   │       └── recipeSlice.ts
│   │
│   ├── services/              # API and external services
│   │   ├── api/
│   │   │   ├── openai.ts
│   │   │   └── types.ts
│   │   └── camera/
│   │       └── imageCapture.ts
│   │
│   ├── hooks/                 # Custom hooks
│   │   ├── useCamera.ts
│   │   ├── useTimer.ts
│   │   └── useRecipes.ts
│   │
│   ├── types/                 # TypeScript types
│   │   ├── recipe.ts
│   │   ├── ingredient.ts
│   │   └── navigation.ts
│   │
│   ├── utils/                 # Utility functions
│   │   ├── imageUtils.ts
│   │   ├── timeUtils.ts
│   │   └── ingredientMapping.ts
│   │
│   ├── constants/             # App constants
│   │   ├── colors.ts
│   │   ├── typography.ts
│   │   └── animations.ts
│   │
│   └── assets/               # Static assets
│       ├── images/
│       ├── animations/
│       └── fonts/
│
├── __tests__/                # Test files
├── package.json
├── tsconfig.json
├── babel.config.js
├── metro.config.js
└── app.json
```

---

## Dependencies & Libraries

### package.json

```json
{
  "name": "MealApp",
  "version": "1.0.0",
  "dependencies": {
    "react": "18.2.0",
    "react-native": "0.73.0",

    "// Navigation": "",
    "@react-navigation/native": "^6.1.9",
    "@react-navigation/native-stack": "^6.9.17",
    "react-native-screens": "^3.29.0",
    "react-native-safe-area-context": "^4.8.2",

    "// State Management": "",
    "zustand": "^4.4.7",

    "// Networking": "",
    "axios": "^1.6.2",

    "// UI Components": "",
    "react-native-linear-gradient": "^2.8.3",
    "react-native-reanimated": "^3.6.1",
    "lottie-react-native": "^6.4.1",
    "react-native-fast-image": "^8.6.3",

    "// Camera": "",
    "react-native-vision-camera": "^3.6.16",
    "react-native-fs": "^2.20.0",

    "// Utilities": "",
    "react-native-gesture-handler": "^2.14.0",
    "react-native-pager-view": "^6.2.2",
    "base-64": "^1.0.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.45",
    "@types/react-native": "^0.73.0",
    "typescript": "^5.3.3",
    "@testing-library/react-native": "^12.4.3",
    "jest": "^29.7.0"
  }
}
```

### Installation Commands

```bash
# Create new React Native project
npx react-native init MealApp --template react-native-template-typescript

# Install navigation
npm install @react-navigation/native @react-navigation/native-stack
npm install react-native-screens react-native-safe-area-context

# Install state management
npm install zustand

# Install networking
npm install axios

# Install UI libraries
npm install react-native-linear-gradient
npm install react-native-reanimated
npm install lottie-react-native
npm install react-native-fast-image

# Install camera
npm install react-native-vision-camera
npm install react-native-fs

# Install utilities
npm install react-native-gesture-handler
npm install react-native-pager-view
npm install base-64

# iOS specific
cd ios && pod install && cd ..
```

---

## Screen-by-Screen Migration

### OnboardingScreen

**Original (Kotlin/Compose)**:
```kotlin
@Composable
fun OnboardingScreen(navController: NavHostController) {
    val pagerState = rememberPagerState()
    HorizontalPager(count = 3, state = pagerState) { page ->
        OnboardingPage(pages[page])
    }
}
```

**React Native Version**:
```tsx
// src/screens/OnboardingScreen.tsx
import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import PagerView from 'react-native-pager-view';
import LottieView from 'lottie-react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { GradientBackground } from '../components/common/GradientBackground';
import { StandardButton } from '../components/common/StandardButton';
import { PageIndicator } from '../components/common/PageIndicator';

const pages = [
  {
    title: 'Take a picture of your Fridge',
    description: 'Open your fridge, and snap a picture of its contents.',
    animation: require('../assets/animations/camera_animation.json'),
  },
  {
    title: 'Let AI generate Meals',
    description: 'Using advanced AI, we\'ll analyze your ingredients.',
    animation: require('../assets/animations/generate_meals_animation.json'),
  },
  {
    title: 'Start Cooking!',
    description: 'Pick a recipe and follow step-by-step instructions.',
    animation: require('../assets/animations/cooking_animation.json'),
  },
];

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Onboarding'>;
};

export const OnboardingScreen: React.FC<Props> = ({ navigation }) => {
  const pagerRef = useRef<PagerView>(null);
  const [currentPage, setCurrentPage] = useState(0);

  const handleNext = () => {
    if (currentPage < pages.length - 1) {
      pagerRef.current?.setPage(currentPage + 1);
    } else {
      navigation.navigate('Camera');
    }
  };

  const handleBack = () => {
    if (currentPage > 0) {
      pagerRef.current?.setPage(currentPage - 1);
    }
  };

  return (
    <GradientBackground>
      <View style={styles.container}>
        <PagerView
          ref={pagerRef}
          style={styles.pager}
          initialPage={0}
          onPageSelected={(e) => setCurrentPage(e.nativeEvent.position)}
        >
          {pages.map((page, index) => (
            <View key={index} style={styles.page}>
              <LottieView
                source={page.animation}
                autoPlay
                loop
                style={styles.animation}
              />
              <Text style={styles.title}>{page.title}</Text>
              <Text style={styles.description}>{page.description}</Text>
            </View>
          ))}
        </PagerView>

        <PageIndicator total={pages.length} current={currentPage} />

        <View style={styles.buttonContainer}>
          <StandardButton
            title="Back"
            onPress={handleBack}
            disabled={currentPage === 0}
            variant="secondary"
          />
          <StandardButton
            title={currentPage === pages.length - 1 ? 'Get Started' : 'Next'}
            onPress={handleNext}
          />
        </View>
      </View>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  pager: {
    flex: 1,
  },
  page: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  animation: {
    width: 280,
    height: 280,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 32,
  },
  description: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginTop: 16,
    paddingHorizontal: 24,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 24,
  },
});
```

---

### CameraScreen

**React Native Version**:
```tsx
// src/screens/CameraScreen.tsx
import React, { useCallback, useRef } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import {
  Camera,
  useCameraDevice,
  useCameraPermission,
} from 'react-native-vision-camera';
import { useNavigation } from '@react-navigation/native';
import { useAppStore } from '../store/useAppStore';
import { GradientBackground } from '../components/common/GradientBackground';
import { TopBar } from '../components/common/TopBar';
import { ProcessRow } from '../components/common/ProcessRow';
import { StandardButton } from '../components/common/StandardButton';

export const CameraScreen: React.FC = () => {
  const navigation = useNavigation();
  const camera = useRef<Camera>(null);
  const device = useCameraDevice('back');
  const { hasPermission, requestPermission } = useCameraPermission();
  const setImageUri = useAppStore((state) => state.setImageUri);

  React.useEffect(() => {
    if (!hasPermission) {
      requestPermission();
    }
  }, [hasPermission, requestPermission]);

  const capturePhoto = useCallback(async () => {
    try {
      if (camera.current) {
        const photo = await camera.current.takePhoto({
          qualityPrioritization: 'quality',
        });
        setImageUri(`file://${photo.path}`);
        navigation.navigate('ImagePreview');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to capture photo');
    }
  }, [navigation, setImageUri]);

  if (!hasPermission) {
    return (
      <GradientBackground>
        <View style={styles.centered}>
          <Text>Camera permission required</Text>
          <StandardButton title="Grant Permission" onPress={requestPermission} />
        </View>
      </GradientBackground>
    );
  }

  if (!device) {
    return (
      <GradientBackground>
        <View style={styles.centered}>
          <Text>No camera device found</Text>
        </View>
      </GradientBackground>
    );
  }

  return (
    <GradientBackground>
      <TopBar showBackButton />
      <ProcessRow currentStep={0} />

      <View style={styles.cameraContainer}>
        <Camera
          ref={camera}
          style={styles.camera}
          device={device}
          isActive={true}
          photo={true}
        />
      </View>

      <View style={styles.bottomBar}>
        <StandardButton
          title="Capture Image From Camera"
          onPress={capturePhoto}
        />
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
  cameraContainer: {
    flex: 1,
    margin: 16,
    borderRadius: 16,
    overflow: 'hidden',
  },
  camera: {
    flex: 1,
  },
  bottomBar: {
    padding: 24,
  },
});
```

---

### IngredientScreen

**React Native Version**:
```tsx
// src/screens/IngredientScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAppStore } from '../store/useAppStore';
import { generateRecipes } from '../services/api/openai';
import { GradientBackground } from '../components/common/GradientBackground';
import { TopBar } from '../components/common/TopBar';
import { SegmentedProgressBar } from '../components/common/SegmentedProgressBar';
import { IngredientCard } from '../components/ingredient/IngredientCard';
import { StandardButton } from '../components/common/StandardButton';
import { LoadingScreen } from '../components/common/LoadingScreen';

export const IngredientScreen: React.FC = () => {
  const navigation = useNavigation();
  const [newIngredient, setNewIngredient] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const ingredients = useAppStore((state) => state.ingredients);
  const addIngredient = useAppStore((state) => state.addIngredient);
  const removeIngredient = useAppStore((state) => state.removeIngredient);
  const updateIngredient = useAppStore((state) => state.updateIngredient);
  const setRecipes = useAppStore((state) => state.setRecipes);

  const handleAdd = () => {
    if (newIngredient.trim()) {
      addIngredient(newIngredient.trim());
      setNewIngredient('');
    }
  };

  const handleGenerateRecipes = async () => {
    if (ingredients.length === 0) {
      Alert.alert('Error', 'Please add at least one ingredient');
      return;
    }

    setIsLoading(true);
    try {
      const recipes = await generateRecipes(ingredients);
      setRecipes(recipes);
      navigation.navigate('Meal');
    } catch (error) {
      Alert.alert('Error', 'Failed to generate recipes');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <LoadingScreen type="recipes" />;
  }

  return (
    <GradientBackground>
      <TopBar showBackButton />
      <SegmentedProgressBar currentStep={2} totalSteps={3} />

      <Text style={styles.header}>Detected Ingredients:</Text>

      <FlatList
        data={ingredients}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <IngredientCard
            ingredient={item}
            onEdit={(newValue) => updateIngredient(index, newValue)}
            onDelete={() => removeIngredient(index)}
          />
        )}
        style={styles.list}
        contentContainerStyle={styles.listContent}
      />

      <View style={styles.addContainer}>
        <TextInput
          style={styles.input}
          value={newIngredient}
          onChangeText={setNewIngredient}
          placeholder="Add ingredient..."
          placeholderTextColor="rgba(255, 255, 255, 0.5)"
          onSubmitEditing={handleAdd}
        />
        <StandardButton title="Add" onPress={handleAdd} variant="small" />
      </View>

      <View style={styles.bottomBar}>
        <StandardButton
          title="Generate Recipes"
          onPress={handleGenerateRecipes}
        />
      </View>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    padding: 16,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 16,
  },
  addContainer: {
    flexDirection: 'row',
    padding: 16,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    padding: 12,
    color: '#FFFFFF',
    marginRight: 8,
  },
  bottomBar: {
    padding: 16,
  },
});
```

---

## Component Migration

### GradientBackground

```tsx
// src/components/common/GradientBackground.tsx
import React from 'react';
import { StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Props {
  children: React.ReactNode;
}

export const GradientBackground: React.FC<Props> = ({ children }) => {
  return (
    <LinearGradient
      colors={['#1A4D4D', '#0D2626']}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safe}>
        {children}
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safe: {
    flex: 1,
  },
});
```

### StandardButton

```tsx
// src/components/common/StandardButton.tsx
import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';

interface Props {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'small';
}

export const StandardButton: React.FC<Props> = ({
  title,
  onPress,
  disabled = false,
  variant = 'primary',
}) => {
  const buttonStyle: ViewStyle[] = [styles.button];
  const textStyle: TextStyle[] = [styles.text];

  if (variant === 'secondary') {
    buttonStyle.push(styles.secondary);
    textStyle.push(styles.secondaryText);
  }

  if (variant === 'small') {
    buttonStyle.push(styles.small);
  }

  if (disabled) {
    buttonStyle.push(styles.disabled);
  }

  return (
    <TouchableOpacity
      style={buttonStyle}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <Text style={textStyle}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#4CAF50',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  text: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondary: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  secondaryText: {
    color: '#FFFFFF',
  },
  small: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  disabled: {
    opacity: 0.5,
  },
});
```

---

## State Management Migration

### Zustand Store

```tsx
// src/store/useAppStore.ts
import { create } from 'zustand';
import { Recipe, Ingredient } from '../types';

interface AppState {
  // Image state
  imageUri: string | null;
  setImageUri: (uri: string | null) => void;

  // Ingredients state
  ingredients: string[];
  setIngredients: (ingredients: string[]) => void;
  addIngredient: (ingredient: string) => void;
  removeIngredient: (index: number) => void;
  updateIngredient: (index: number, value: string) => void;
  clearIngredients: () => void;

  // Recipes state
  recipes: Recipe[];
  setRecipes: (recipes: Recipe[]) => void;
  selectedRecipeIndex: number | null;
  selectRecipe: (index: number) => void;
  getSelectedRecipe: () => Recipe | null;

  // Loading states
  isDetectingIngredients: boolean;
  setIsDetectingIngredients: (value: boolean) => void;
  isGeneratingRecipes: boolean;
  setIsGeneratingRecipes: (value: boolean) => void;

  // Reset
  reset: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  // Image
  imageUri: null,
  setImageUri: (uri) => set({ imageUri: uri }),

  // Ingredients
  ingredients: [],
  setIngredients: (ingredients) => set({ ingredients }),
  addIngredient: (ingredient) =>
    set((state) => ({
      ingredients: [...state.ingredients, ingredient],
    })),
  removeIngredient: (index) =>
    set((state) => ({
      ingredients: state.ingredients.filter((_, i) => i !== index),
    })),
  updateIngredient: (index, value) =>
    set((state) => ({
      ingredients: state.ingredients.map((item, i) =>
        i === index ? value : item
      ),
    })),
  clearIngredients: () => set({ ingredients: [] }),

  // Recipes
  recipes: [],
  setRecipes: (recipes) => set({ recipes }),
  selectedRecipeIndex: null,
  selectRecipe: (index) => set({ selectedRecipeIndex: index }),
  getSelectedRecipe: () => {
    const { recipes, selectedRecipeIndex } = get();
    return selectedRecipeIndex !== null ? recipes[selectedRecipeIndex] : null;
  },

  // Loading
  isDetectingIngredients: false,
  setIsDetectingIngredients: (value) => set({ isDetectingIngredients: value }),
  isGeneratingRecipes: false,
  setIsGeneratingRecipes: (value) => set({ isGeneratingRecipes: value }),

  // Reset
  reset: () =>
    set({
      imageUri: null,
      ingredients: [],
      recipes: [],
      selectedRecipeIndex: null,
      isDetectingIngredients: false,
      isGeneratingRecipes: false,
    }),
}));
```

---

## Navigation Migration

### Navigation Setup

```tsx
// src/app/Navigation.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { OnboardingScreen } from '../screens/OnboardingScreen';
import { CameraScreen } from '../screens/CameraScreen';
import { ImagePreviewScreen } from '../screens/ImagePreviewScreen';
import { IngredientScreen } from '../screens/IngredientScreen';
import { MealScreen } from '../screens/MealScreen';
import { RecipeScreen } from '../screens/RecipeScreen';
import { CookAlongScreen } from '../screens/CookAlongScreen';

export type RootStackParamList = {
  Onboarding: undefined;
  Camera: undefined;
  ImagePreview: undefined;
  Ingredient: undefined;
  Meal: undefined;
  Recipe: { mealId: number };
  CookAlong: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const Navigation: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Onboarding"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Camera" component={CameraScreen} />
        <Stack.Screen name="ImagePreview" component={ImagePreviewScreen} />
        <Stack.Screen name="Ingredient" component={IngredientScreen} />
        <Stack.Screen name="Meal" component={MealScreen} />
        <Stack.Screen name="Recipe" component={RecipeScreen} />
        <Stack.Screen name="CookAlong" component={CookAlongScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
```

---

## API Integration Migration

### OpenAI Service

```tsx
// src/services/api/openai.ts
import axios from 'axios';
import { encode as base64Encode } from 'base-64';
import RNFS from 'react-native-fs';
import { Recipe } from '../../types';

const API_BASE_URL = 'https://api.openai.com/v1';
const API_KEY = 'your-api-key'; // Move to environment variable

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000,
  headers: {
    'Authorization': `Bearer ${API_KEY}`,
    'Content-Type': 'application/json',
  },
});

export const analyzeImage = async (imageUri: string): Promise<string[]> => {
  // Read image and convert to base64
  const base64Image = await RNFS.readFile(imageUri.replace('file://', ''), 'base64');

  const response = await api.post('/chat/completions', {
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: `You are a helpful assistant that analyzes images of refrigerators
          and identifies cooking ingredients. List all cooking ingredients you can
          identify as a comma-separated list.`,
      },
      {
        role: 'user',
        content: [
          { type: 'text', text: 'What cooking ingredients can you see?' },
          {
            type: 'image_url',
            image_url: {
              url: `data:image/jpeg;base64,${base64Image}`,
              detail: 'high',
            },
          },
        ],
      },
    ],
    max_tokens: 500,
  });

  const content = response.data.choices[0].message.content;
  return content.split(',').map((item: string) => item.trim());
};

export const generateRecipes = async (ingredients: string[]): Promise<Recipe[]> => {
  const response = await api.post('/chat/completions', {
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: `You are a professional chef. Generate 5 recipes using the
          provided ingredients. Return as JSON array with this structure:
          [{ name, description, ingredients: [{name, quantity}],
          instructions: [{step, approximate_time}], estimated_total_time,
          difficulty, serving_size, nutritional_info }]`,
      },
      {
        role: 'user',
        content: `Available ingredients: ${ingredients.join(', ')}`,
      },
    ],
    max_tokens: 4000,
  });

  const content = response.data.choices[0].message.content;
  return JSON.parse(content);
};
```

---

## Asset Migration

### Copying Assets

```bash
# Create directories
mkdir -p src/assets/images/ingredients
mkdir -p src/assets/animations
mkdir -p src/assets/fonts

# Copy from Android project
cp ../Meal-App/app/src/main/res/raw/*.json src/assets/animations/
cp ../Meal-App/app/src/main/res/drawable/ingredients/*.png src/assets/images/ingredients/
cp ../Meal-App/app/src/main/res/font/*.ttf src/assets/fonts/
cp ../Meal-App/app/src/main/res/font/*.otf src/assets/fonts/
```

### Configure Fonts

```javascript
// react-native.config.js
module.exports = {
  assets: ['./src/assets/fonts/'],
};
```

```bash
npx react-native-asset
```

---

## Migration Checklist

### Phase 1: Project Setup
- [ ] Create new React Native project with TypeScript
- [ ] Install all dependencies
- [ ] Configure navigation
- [ ] Set up state management (Zustand)
- [ ] Configure fonts and assets

### Phase 2: Core Components
- [ ] Migrate GradientBackground
- [ ] Migrate StandardButton
- [ ] Migrate TopBar
- [ ] Migrate ProgressBar components
- [ ] Migrate LoadingScreen

### Phase 3: Screens
- [ ] OnboardingScreen
- [ ] CameraScreen
- [ ] ImagePreviewScreen
- [ ] IngredientScreen
- [ ] MealScreen
- [ ] RecipeScreen
- [ ] CookAlongScreen

### Phase 4: API Integration
- [ ] Set up Axios client
- [ ] Implement image analysis
- [ ] Implement recipe generation
- [ ] Add error handling
- [ ] Test API connectivity

### Phase 5: Features
- [ ] Camera capture
- [ ] Image preview
- [ ] Ingredient editing
- [ ] Recipe display
- [ ] Cook Along timer
- [ ] Lottie animations

### Phase 6: Polish
- [ ] iOS-specific adjustments
- [ ] Android-specific adjustments
- [ ] Performance optimization
- [ ] Error handling
- [ ] Unit tests
- [ ] Integration tests

### Phase 7: Release
- [ ] App icons
- [ ] Splash screen
- [ ] Play Store assets
- [ ] App Store assets
- [ ] Build signed APK
- [ ] Build iOS archive

---

## Timeline Estimate

| Phase | Duration |
|-------|----------|
| Project Setup | 1-2 days |
| Core Components | 2-3 days |
| Screens | 5-7 days |
| API Integration | 2-3 days |
| Features | 3-5 days |
| Polish | 3-5 days |
| Release | 2-3 days |
| **Total** | **18-28 days** |

---

## Resources

- [React Native Documentation](https://reactnative.dev/)
- [React Navigation Documentation](https://reactnavigation.org/)
- [Zustand Documentation](https://docs.pmnd.rs/zustand/)
- [React Native Vision Camera](https://react-native-vision-camera.com/)
- [Lottie React Native](https://github.com/lottie-react-native/lottie-react-native)
