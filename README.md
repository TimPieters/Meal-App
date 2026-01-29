# Meal-App

> An AI-powered mobile application that transforms your fridge contents into delicious recipes using computer vision and natural language processing.

## Overview

Meal-App is an Android application that solves the age-old question: "What should I cook with what I have?" Simply take a picture of your fridge, and the app will:

1. **Detect ingredients** using OpenAI's GPT-4 Vision API
2. **Generate personalized recipes** based on what you have available
3. **Guide you step-by-step** through the cooking process with an interactive Cook Along mode

## Features

### Core Functionality

- **Smart Fridge Scanning**: Take a photo of your fridge and let AI identify all available ingredients
- **Intelligent Recipe Generation**: Get 5 personalized recipe suggestions based on detected ingredients
- **Interactive Ingredient Management**: Add, edit, or remove detected ingredients before generating recipes
- **Detailed Recipe Views**: Each recipe includes ingredients, step-by-step instructions, cooking times, difficulty levels, and nutritional information
- **Cook Along Mode**: Step-by-step cooking guidance with:
  - Visual instructions with contextual animations
  - Built-in countdown timers for each step
  - Progress tracking through recipe steps

### User Experience

- **Onboarding Flow**: Beautiful 3-page introduction with Lottie animations
- **Modern UI**: Material Design 3 with Jetpack Compose
- **Visual Feedback**: Animated loading screens with contextual messages
- **Responsive Design**: Supports Android 7.0 (API 24) and above

## Screenshots

```
[Onboarding] → [Camera] → [Ingredients] → [Recipes] → [Cook Along]
```

## Tech Stack

| Category | Technology |
|----------|------------|
| **Language** | Kotlin 1.9.0 |
| **UI Framework** | Jetpack Compose (Material 3) |
| **Architecture** | MVVM with SharedViewModel |
| **Navigation** | Jetpack Navigation Compose |
| **Networking** | Retrofit 2.9.0 + OkHttp |
| **Image Loading** | Coil Compose 2.5.0 |
| **Animations** | Lottie 6.6.0 |
| **Camera** | CameraX 1.3.0 |
| **AI Backend** | OpenAI GPT-4 Vision & GPT-4o-mini |

## Project Structure

```
Meal-App/
├── app/
│   └── src/main/
│       ├── java/com/example/app/
│       │   ├── MainActivity.kt              # Entry point
│       │   ├── SharedViewModel.kt           # Central state management
│       │   ├── composables.kt               # Reusable UI components
│       │   ├── createImageFile.kt           # Image capture utilities
│       │   ├── Navigation/
│       │   │   └── NavGraph.kt              # Navigation routes
│       │   ├── UIUX/screens/
│       │   │   ├── OnboardingScreen.kt      # Welcome carousel
│       │   │   ├── CameraScreen.kt          # Fridge photo capture
│       │   │   ├── ImagePreviewScreen.kt    # Review captured image
│       │   │   ├── IngredientScreen.kt      # Edit ingredients
│       │   │   ├── IngredientLoadingScreen.kt
│       │   │   ├── MealScreen.kt            # Recipe list
│       │   │   ├── MealLoadingScreen.kt
│       │   │   ├── RecipeScreen.kt          # Recipe details
│       │   │   └── CookAlongModeScreen.kt   # Step-by-step cooking
│       │   ├── Server/
│       │   │   ├── OpenAIApiService.kt      # API interface
│       │   │   ├── OpenAIRepository.kt      # API logic
│       │   │   ├── OpenAIViewModel.kt       # API state management
│       │   │   ├── RetrofitInstance.kt      # HTTP client setup
│       │   │   └── models/                  # Request/Response models
│       │   └── ui/theme/                    # Material theming
│       └── res/
│           ├── drawable/                    # Images and icons
│           ├── font/                        # Proxima Nova fonts
│           ├── raw/                         # Lottie animations
│           └── values/                      # Colors, strings, themes
├── docs/                                    # Documentation
└── gradle/                                  # Build configuration
```

## Getting Started

### Prerequisites

- Android Studio Hedgehog (2023.1.1) or newer
- JDK 17+
- Android SDK 34
- OpenAI API Key with GPT-4 Vision access

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/Meal-App.git
   cd Meal-App
   ```

2. **Configure API Key**

   Open `OpenAIRepository.kt` and add your OpenAI API key:
   ```kotlin
   private val apiKey = "your-openai-api-key-here"
   ```

3. **Build and Run**
   ```bash
   ./gradlew assembleDebug
   ```

   Or open in Android Studio and click Run.

### Permissions

The app requires the following permissions:
- `CAMERA` - To capture fridge photos
- `READ_MEDIA_IMAGES` - To access captured photos
- `INTERNET` - To communicate with OpenAI API

## App Flow

```
┌─────────────────┐
│   Onboarding    │  Welcome screens explaining the app
└────────┬────────┘
         │
┌────────▼────────┐
│  Camera Screen  │  Take photo of your fridge
└────────┬────────┘
         │
┌────────▼────────┐
│  Image Preview  │  Confirm and submit for analysis
└────────┬────────┘
         │
         │  ← OpenAI Vision API (ingredient detection)
         │
┌────────▼────────┐
│   Ingredients   │  Review/edit detected ingredients
└────────┬────────┘
         │
         │  ← OpenAI GPT-4 (recipe generation)
         │
┌────────▼────────┐
│  Recipe List    │  Browse 5 generated recipes
└────────┬────────┘
         │
┌────────▼────────┐
│ Recipe Details  │  View full recipe with ingredients & steps
└────────┬────────┘
         │
┌────────▼────────┐
│ Cook Along Mode │  Step-by-step guidance with timers
└─────────────────┘
```

## Documentation

Comprehensive documentation is available in the `/docs` folder:

- [Architecture Overview](docs/architecture.md) - System design and patterns
- [Screens Guide](docs/screens.md) - Detailed screen documentation
- [UI Components](docs/components.md) - Reusable composables
- [API Integration](docs/api-integration.md) - OpenAI API implementation
- [State Management](docs/state-management.md) - ViewModel and data flow
- [Navigation](docs/navigation.md) - App navigation structure
- [Assets](docs/assets.md) - Images, animations, and fonts
- [Data Models](docs/data-models.md) - Data structures and types
- [Setup Guide](docs/setup-guide.md) - Development environment setup
- [React Native Migration](docs/react-native-migration.md) - Migration planning guide

## API Usage

The app uses two OpenAI models:

### GPT-4 Vision (gpt-4o)
Used for analyzing fridge images and detecting ingredients. The image is sent as base64-encoded data with a specialized prompt.

### GPT-4o-mini
Used for generating recipes from the detected ingredients. Returns structured JSON with detailed recipe information.

## Configuration

### Build Configuration

| Property | Value |
|----------|-------|
| Min SDK | 24 (Android 7.0) |
| Target SDK | 34 (Android 14) |
| Compile SDK | 34 |
| Kotlin | 1.9.0 |
| JVM Target | 1.8 |

### Dependencies

Key dependencies from `app/build.gradle.kts`:

```kotlin
// Jetpack Compose
implementation(platform("androidx.compose:compose-bom:2023.08.00"))
implementation("androidx.compose.material3:material3")

// Navigation
implementation("androidx.navigation:navigation-compose:2.7.5")

// Networking
implementation("com.squareup.retrofit2:retrofit:2.9.0")

// Image Loading
implementation("io.coil-kt:coil-compose:2.5.0")

// Animations
implementation("com.airbnb.android:lottie-compose:6.0.0")

// Camera
implementation("androidx.camera:camera-camera2:1.3.0")
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [OpenAI](https://openai.com) for GPT-4 Vision API
- [Lottie](https://lottiefiles.com) for beautiful animations
- [Jetpack Compose](https://developer.android.com/jetpack/compose) for modern Android UI
- [Material Design 3](https://m3.material.io) for design guidelines

---

**Note**: This is a prototype/demo application. For production use, ensure proper API key management, error handling, and security measures are implemented.
