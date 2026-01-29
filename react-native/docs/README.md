# Meal-App Documentation

Welcome to the comprehensive documentation for Meal-App - an AI-powered recipe generation application.

## Quick Links

| Document | Description |
|----------|-------------|
| [Architecture](architecture.md) | System design, patterns, and technical decisions |
| [Screens](screens.md) | Detailed documentation of all app screens |
| [Components](components.md) | Reusable UI components and composables |
| [API Integration](api-integration.md) | OpenAI API implementation details |
| [State Management](state-management.md) | ViewModel and data flow |
| [Navigation](navigation.md) | App navigation structure and routes |
| [Assets](assets.md) | Images, animations, and fonts inventory |
| [Data Models](data-models.md) | Data structures and type definitions |
| [Setup Guide](setup-guide.md) | Development environment setup |
| [React Native Migration](react-native-migration.md) | Guide for migrating to React Native |

## App Overview

Meal-App is an Android application that:

1. **Captures** a photo of your fridge
2. **Detects** ingredients using AI (GPT-4 Vision)
3. **Generates** personalized recipes from those ingredients
4. **Guides** you through cooking with step-by-step instructions

## Technology Stack

| Category | Technology |
|----------|------------|
| Platform | Android (API 24-34) |
| Language | Kotlin 1.9.0 |
| UI | Jetpack Compose + Material 3 |
| Architecture | MVVM |
| Networking | Retrofit + OkHttp |
| AI Backend | OpenAI GPT-4 Vision & GPT-4o-mini |

## Project Structure

```
Meal-App/
├── app/src/main/
│   ├── java/com/example/app/
│   │   ├── MainActivity.kt
│   │   ├── SharedViewModel.kt
│   │   ├── Navigation/
│   │   ├── UIUX/screens/
│   │   ├── Server/
│   │   └── ui/theme/
│   └── res/
│       ├── drawable/
│       ├── font/
│       ├── raw/
│       └── values/
├── docs/                    # You are here
└── gradle/
```

## Getting Started

1. Read the [Setup Guide](setup-guide.md) to configure your development environment
2. Review the [Architecture](architecture.md) to understand the app structure
3. Explore individual documentation files for specific components

## For Migration

If you're planning to migrate to React Native, start with the [React Native Migration Guide](react-native-migration.md) which provides:

- Technology mapping (Kotlin → TypeScript)
- Component equivalents (Compose → React Native)
- Screen-by-screen migration examples
- State management patterns
- Complete migration checklist

## Documentation Conventions

- **Code blocks** show actual implementation code
- **Tables** summarize properties and configurations
- **Diagrams** use ASCII art for compatibility
- **Examples** demonstrate practical usage

## Contributing to Documentation

When adding new features:

1. Update relevant documentation files
2. Add new screens to `screens.md`
3. Add new components to `components.md`
4. Update data models in `data-models.md`
5. Keep the migration guide current

---

*Last updated: January 2026*
