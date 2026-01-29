# Meal App - React Native

AI-powered recipe generation app migrated from Android (Kotlin/Jetpack Compose) to React Native.

## Project Overview

This app allows users to:
1. Take a picture of their fridge
2. AI detects ingredients using GPT-4 Vision
3. Generate personalized recipes from detected ingredients
4. Follow step-by-step cooking instructions with timers

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React Native 0.73 + Expo |
| Language | TypeScript (strict mode) |
| State Management | Zustand |
| Navigation | React Navigation 6 |
| HTTP Client | Axios |
| Animations | Lottie React Native |
| Camera | Expo Camera |

## Project Structure

```
src/
├── screens/           # Screen components (one per route)
├── components/        # Reusable UI components
│   ├── common/        # Shared components (buttons, headers, etc.)
│   ├── ingredient/    # Ingredient-related components
│   └── recipe/        # Recipe-related components
├── store/             # Zustand state management
├── services/          # API and external services
│   └── api/           # OpenAI API integration
├── hooks/             # Custom React hooks
├── types/             # TypeScript type definitions
├── utils/             # Utility functions
├── constants/         # App constants (colors, config)
└── assets/            # Static assets
    ├── images/        # PNG/JPG images
    ├── animations/    # Lottie JSON files
    └── fonts/         # Custom fonts
```

## Code Conventions

### File Naming
- Components: PascalCase (`MealCard.tsx`)
- Hooks: camelCase with `use` prefix (`useTimer.ts`)
- Utils: camelCase (`formatTime.ts`)
- Types: PascalCase (`Recipe.ts`)

### Component Structure
```tsx
// 1. Imports
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// 2. Types
interface Props {
  title: string;
}

// 3. Component
export const MyComponent: React.FC<Props> = ({ title }) => {
  return (
    <View style={styles.container}>
      <Text>{title}</Text>
    </View>
  );
};

// 4. Styles (at bottom)
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
```

### State Management
- Use Zustand store for global state
- Use local useState for component-specific state
- Keep API calls in services, not components

## Common Commands

```bash
npm start          # Start Expo dev server
npm run android    # Run on Android
npm run ios        # Run on iOS
npm test           # Run tests
npm run lint       # Run ESLint
npm run typecheck  # TypeScript check
```

## App Flow

```
Onboarding → Camera → ImagePreview → Ingredients → Meals → Recipe → CookAlong
```

## API Integration

Uses OpenAI API:
- **GPT-4 Vision (gpt-4o)**: Analyzes fridge images, returns ingredient list
- **GPT-4o-mini**: Generates recipes from ingredients as JSON

API key should be stored in environment variables (not committed).

## Key Features to Implement

1. **OnboardingScreen**: 3-page carousel with Lottie animations
2. **CameraScreen**: Capture fridge photo
3. **ImagePreviewScreen**: Review photo, submit for analysis
4. **IngredientScreen**: Edit detected ingredients
5. **MealScreen**: Display generated recipes
6. **RecipeScreen**: Show recipe details with ingredients/steps
7. **CookAlongScreen**: Step-by-step cooking with timers

## Original Documentation

See `/docs/` folder for complete migration documentation from the Android version:
- `architecture.md` - System design
- `screens.md` - Screen specifications
- `components.md` - Component library
- `api-integration.md` - API details
- `data-models.md` - Type definitions
- `react-native-migration.md` - Migration guide

## Testing

- Write tests for all screens and components
- Use React Native Testing Library
- Run tests before committing: `npm test`

## Environment Variables

Create `.env` file (not committed):
```
OPENAI_API_KEY=your-api-key-here
```
