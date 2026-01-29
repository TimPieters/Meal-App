# Meal App - React Native

> AI-powered recipe generation app that transforms your fridge contents into delicious recipes.

## Overview

Meal App is a cross-platform mobile application built with React Native and Expo. Simply take a picture of your fridge, and the app will:

1. **Detect ingredients** using OpenAI's GPT-4 Vision API
2. **Generate personalized recipes** based on what you have available
3. **Guide you step-by-step** through the cooking process with an interactive Cook Along mode

This is a React Native migration of the original Android (Kotlin/Jetpack Compose) application.

## Features

- **Smart Fridge Scanning**: Take a photo and let AI identify ingredients
- **Intelligent Recipe Generation**: Get 5 personalized recipe suggestions
- **Interactive Ingredient Management**: Add, edit, or remove detected ingredients
- **Detailed Recipe Views**: Complete with ingredients, instructions, cooking times, and nutritional info
- **Cook Along Mode**: Step-by-step guidance with built-in timers

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React Native 0.73 + Expo |
| Language | TypeScript |
| State Management | Zustand |
| Navigation | React Navigation 6 |
| Networking | Axios |
| Animations | Lottie React Native |
| Camera | Expo Camera |
| UI | Custom components with Linear Gradient |

## Project Structure

```
meal-app-rn/
├── src/
│   ├── screens/           # Screen components
│   ├── components/        # Reusable UI components
│   │   ├── common/        # Shared components
│   │   ├── ingredient/    # Ingredient components
│   │   └── recipe/        # Recipe components
│   ├── store/             # Zustand state management
│   ├── services/          # API services
│   ├── navigation/        # Navigation configuration
│   ├── hooks/             # Custom React hooks
│   ├── types/             # TypeScript types
│   ├── utils/             # Utility functions
│   ├── constants/         # Colors, typography, config
│   └── assets/            # Images, animations, fonts
├── docs/                  # Documentation from original project
├── App.tsx                # App entry point
└── CLAUDE.md              # Claude Code project memory
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac) or Android Emulator

### Installation

```bash
# Clone the repository
git clone https://github.com/TimPieters/meal-app-rn.git
cd meal-app-rn

# Install dependencies
npm install

# Start development server
npm start
```

### Running the App

```bash
# Start Expo development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

### API Configuration

Create a `.env` file in the project root:

```
OPENAI_API_KEY=your-api-key-here
```

Then update the API key references in:
- `src/screens/ImagePreviewScreen.tsx`
- `src/screens/IngredientScreen.tsx`

## App Flow

```
Onboarding → Camera → Image Preview → Ingredients → Recipes → Recipe Details → Cook Along
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start Expo dev server |
| `npm run android` | Run on Android |
| `npm run ios` | Run on iOS |
| `npm test` | Run tests |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | TypeScript check |

## Documentation

See the `/docs` folder for comprehensive documentation:

- [Architecture](docs/architecture.md) - System design and patterns
- [Screens](docs/screens.md) - Screen specifications
- [Components](docs/components.md) - Component library
- [API Integration](docs/api-integration.md) - OpenAI API details
- [State Management](docs/state-management.md) - Zustand store patterns
- [React Native Migration](docs/react-native-migration.md) - Migration guide

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Original Project

This app was migrated from an Android application built with:
- Kotlin 1.9.0
- Jetpack Compose
- Material Design 3

See the [original repository](https://github.com/TimPieters/Meal-App) for the Android version.

## License

This project is licensed under the MIT License.
