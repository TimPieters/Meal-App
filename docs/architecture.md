# Architecture Overview

This document provides a comprehensive overview of the Meal-App architecture, design patterns, and technical decisions.

## Table of Contents

- [High-Level Architecture](#high-level-architecture)
- [Design Patterns](#design-patterns)
- [Layer Architecture](#layer-architecture)
- [Data Flow](#data-flow)
- [Dependency Graph](#dependency-graph)
- [Key Architectural Decisions](#key-architectural-decisions)

---

## High-Level Architecture

Meal-App follows a **Clean Architecture** approach adapted for Android with Jetpack Compose, implementing the **MVVM (Model-View-ViewModel)** pattern.

```
┌─────────────────────────────────────────────────────────────────┐
│                        PRESENTATION LAYER                        │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐  │
│  │   Screens   │  │ Composables │  │      Navigation         │  │
│  │  (UIUX/)    │  │  (shared)   │  │      (NavGraph)         │  │
│  └──────┬──────┘  └──────┬──────┘  └───────────┬─────────────┘  │
└─────────┼────────────────┼─────────────────────┼────────────────┘
          │                │                     │
          ▼                ▼                     ▼
┌─────────────────────────────────────────────────────────────────┐
│                          DOMAIN LAYER                            │
│  ┌───────────────────────┐  ┌─────────────────────────────────┐ │
│  │    SharedViewModel    │  │       OpenAIViewModel           │ │
│  │  (Central App State)  │  │    (API State Management)       │ │
│  └───────────┬───────────┘  └───────────────┬─────────────────┘ │
└──────────────┼──────────────────────────────┼───────────────────┘
               │                              │
               ▼                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                          DATA LAYER                              │
│  ┌───────────────────────┐  ┌─────────────────────────────────┐ │
│  │   OpenAIRepository    │  │       RetrofitInstance          │ │
│  │   (API Operations)    │  │      (HTTP Client Setup)        │ │
│  └───────────┬───────────┘  └───────────────┬─────────────────┘ │
│              │                              │                    │
│  ┌───────────▼───────────┐  ┌───────────────▼─────────────────┐ │
│  │   OpenAIApiService    │  │         Data Models             │ │
│  │   (API Interface)     │  │   (Request/Response Types)      │ │
│  └───────────────────────┘  └─────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────────────────────────┐
│                        EXTERNAL SERVICES                         │
│                         OpenAI API                               │
│                   (GPT-4 Vision & GPT-4o-mini)                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Design Patterns

### 1. MVVM (Model-View-ViewModel)

The app uses MVVM with a twist - a **SharedViewModel** that acts as a single source of truth for cross-screen state.

```kotlin
// ViewModel holds state
class SharedViewModel : ViewModel() {
    private val _ingredients = MutableLiveData<MutableList<String>>()
    val ingredients: LiveData<MutableList<String>> = _ingredients
}

// Composable observes state
@Composable
fun IngredientScreen(viewModel: SharedViewModel) {
    val ingredients by viewModel.ingredients.observeAsState(mutableListOf())
    // UI reacts to state changes
}
```

### 2. Repository Pattern

API calls are abstracted through a Repository layer, separating data fetching from UI logic.

```kotlin
class OpenAIRepository {
    private val apiService = RetrofitInstance.api

    suspend fun sendImageToOpenAI(base64Image: String): String {
        // Handle API communication
    }

    suspend fun generateRecipes(ingredients: List<String>): String {
        // Handle recipe generation
    }
}
```

### 3. Observer Pattern

Using LiveData with Compose's `observeAsState()` for reactive UI updates.

```kotlin
// In ViewModel
private val _isLoading = MutableLiveData(false)
val isLoading: LiveData<Boolean> = _isLoading

// In Composable
val isLoading by viewModel.isLoading.observeAsState(false)
if (isLoading) {
    LoadingScreen()
}
```

### 4. Sealed Class Pattern

Used for type-safe navigation routes and content types.

```kotlin
// Navigation routes
sealed class Screen(val route: String) {
    object Onboarding : Screen("onboarding_screen")
    object Camera : Screen("camera_screen")
    object Recipe : Screen("recipe_screen/{mealId}")
}

// API content types
sealed class Content {
    data class Text(val text: String) : Content()
    data class ImageUrl(val image_url: ImageData) : Content()
}
```

### 5. Singleton Pattern

Retrofit instance is created as a singleton to ensure consistent HTTP client configuration.

```kotlin
object RetrofitInstance {
    private val client = OkHttpClient.Builder()
        .connectTimeout(60, TimeUnit.SECONDS)
        .build()

    val api: OpenAIApiService by lazy {
        Retrofit.Builder()
            .baseUrl("https://api.openai.com/")
            .client(client)
            .build()
            .create(OpenAIApiService::class.java)
    }
}
```

---

## Layer Architecture

### Presentation Layer

**Location**: `app/src/main/java/com/example/app/UIUX/screens/`

| Component | Responsibility |
|-----------|----------------|
| Screens | Full-screen composables handling specific features |
| Composables | Reusable UI components (buttons, cards, etc.) |
| Navigation | Route definitions and navigation logic |
| Theme | Colors, typography, and Material theme |

### Domain Layer

**Location**: `app/src/main/java/com/example/app/`

| Component | Responsibility |
|-----------|----------------|
| SharedViewModel | Central state management for app-wide data |
| OpenAIViewModel | API-specific state and operations |
| Business Logic | Recipe parsing, ingredient manipulation |

### Data Layer

**Location**: `app/src/main/java/com/example/app/Server/`

| Component | Responsibility |
|-----------|----------------|
| OpenAIRepository | API call orchestration and response handling |
| OpenAIApiService | Retrofit interface for API endpoints |
| RetrofitInstance | HTTP client configuration |
| Data Models | Request/Response data structures |

---

## Data Flow

### Image Analysis Flow

```
┌──────────────┐     ┌───────────────┐     ┌──────────────────┐
│ CameraScreen │────▶│ ImagePreview  │────▶│ IngredientScreen │
│              │     │    Screen     │     │                  │
└──────────────┘     └───────┬───────┘     └────────▲─────────┘
                             │                      │
                             ▼                      │
                    ┌────────────────┐              │
                    │ SharedViewModel│──────────────┘
                    │ setImageUri()  │
                    └────────┬───────┘
                             │
                             ▼
                    ┌────────────────┐
                    │ OpenAI Repo    │
                    │ sendImageTo    │
                    │ OpenAI()       │
                    └────────┬───────┘
                             │
                             ▼
                    ┌────────────────┐
                    │ OpenAI API     │
                    │ GPT-4 Vision   │
                    └────────────────┘
```

### Recipe Generation Flow

```
┌──────────────────┐     ┌───────────────┐     ┌──────────────┐
│ IngredientScreen │────▶│  MealScreen   │────▶│ RecipeScreen │
│ "Generate"       │     │               │     │              │
└────────┬─────────┘     └───────▲───────┘     └──────────────┘
         │                       │
         ▼                       │
┌────────────────┐               │
│ SharedViewModel│───────────────┘
│ generateRecipes│
└────────┬───────┘
         │
         ▼
┌────────────────┐
│ OpenAI Repo    │
│ generateRecipes│
└────────┬───────┘
         │
         ▼
┌────────────────┐
│ OpenAI API     │
│ GPT-4o-mini    │
└────────────────┘
```

### State Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                      SharedViewModel                         │
│                                                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │capturedImage│  │ ingredients │  │  generatedRecipes   │ │
│  │    Uri      │  │   List      │  │       List          │ │
│  └──────┬──────┘  └──────┬──────┘  └──────────┬──────────┘ │
│         │                │                     │            │
│  ┌──────┴──────┐  ┌──────┴──────┐  ┌──────────┴──────────┐ │
│  │ isDetecting │  │isGenerating │  │  selectedRecipe     │ │
│  │ Ingredients │  │   Recipes   │  │     (by index)      │ │
│  └─────────────┘  └─────────────┘  └─────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
         │                │                     │
         ▼                ▼                     ▼
┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐
│ ImagePreview│  │ Ingredient  │  │  MealScreen / Recipe    │
│   Screen    │  │   Screen    │  │      Screen             │
└─────────────┘  └─────────────┘  └─────────────────────────┘
```

---

## Dependency Graph

```
MainActivity
    │
    ├──▶ AppTheme (Theme.kt)
    │
    └──▶ NavGraph
            │
            ├──▶ SharedViewModel (shared across all screens)
            │
            ├──▶ OnboardingScreen
            │       └──▶ Lottie Animations
            │
            ├──▶ CameraScreen
            │       ├──▶ composables.kt (TopBar, ProcessRow, etc.)
            │       └──▶ createImageFile.kt
            │
            ├──▶ ImagePreviewScreen
            │       ├──▶ OpenAIRepository
            │       ├──▶ IngredientLoadingScreen
            │       └──▶ composables.kt
            │
            ├──▶ IngredientScreen
            │       ├──▶ OpenAIRepository
            │       ├──▶ MealLoadingScreen
            │       └──▶ composables.kt
            │
            ├──▶ MealScreen
            │       └──▶ composables.kt
            │
            ├──▶ RecipeScreen
            │       └──▶ composables.kt
            │
            └──▶ CookAlongModeScreen
                    └──▶ Lottie Animations
```

---

## Key Architectural Decisions

### 1. SharedViewModel vs Multiple ViewModels

**Decision**: Use a single SharedViewModel for app-wide state.

**Rationale**:
- Simplifies data sharing between screens
- Reduces boilerplate for passing data through navigation
- Centralized state management for debugging
- Trade-off: Less modularity, but acceptable for app size

### 2. LiveData over StateFlow

**Decision**: Use LiveData with `observeAsState()` in Compose.

**Rationale**:
- Simpler lifecycle management
- Works well with existing Android ecosystem
- Easy migration path if needed
- Note: StateFlow would be more "Compose-native"

### 3. Repository in ViewModel

**Decision**: Repository is instantiated directly in screens/ViewModels.

**Rationale**:
- Simpler for prototype stage
- Future improvement: Dependency injection (Hilt/Koin)

### 4. Retrofit for Networking

**Decision**: Use Retrofit with Gson converter for API calls.

**Rationale**:
- Industry standard for Android
- Strong typing with data classes
- Good error handling capabilities
- Easy to configure timeouts and interceptors

### 5. Coil for Image Loading

**Decision**: Use Coil over Glide/Picasso.

**Rationale**:
- First-class Compose support
- Kotlin-first library
- Lightweight and performant
- Easy caching and transformations

### 6. Single Activity Architecture

**Decision**: One MainActivity with Compose Navigation.

**Rationale**:
- Modern Android best practice
- Simpler navigation management
- Better state preservation
- Easier deep linking support

---

## File Structure Mapping

```
com.example.app/
│
├── MainActivity.kt                 # App entry point, theme setup
├── SharedViewModel.kt              # Central state container
├── composables.kt                  # Shared UI components
├── createImageFile.kt              # Image file utilities
│
├── Navigation/
│   └── NavGraph.kt                 # Navigation routes & setup
│
├── UIUX/screens/
│   ├── OnboardingScreen.kt         # Welcome carousel
│   ├── CameraScreen.kt             # Photo capture UI
│   ├── ImagePreviewScreen.kt       # Image confirmation
│   ├── IngredientScreen.kt         # Ingredient editor
│   ├── IngredientLoadingScreen.kt  # Loading animation
│   ├── MealScreen.kt               # Recipe list
│   ├── MealLoadingScreen.kt        # Generation loading
│   ├── RecipeScreen.kt             # Recipe details
│   └── CookAlongModeScreen.kt      # Step-by-step cooking
│
├── Server/
│   ├── OpenAIApiService.kt         # Retrofit API interface
│   ├── OpenAIRepository.kt         # API business logic
│   ├── OpenAIViewModel.kt          # API state management
│   ├── RetrofitInstance.kt         # HTTP client singleton
│   ├── ResponseModel.kt            # Response types
│   └── models/
│       ├── OpenAIChatRequest.kt    # Chat request structure
│       ├── OpenAIRequest.kt        # Base request
│       └── OpenAIResponse.kt       # API response types
│
└── ui/theme/
    ├── Color.kt                    # Color definitions
    ├── Theme.kt                    # Material theme
    └── Type.kt                     # Typography
```

---

## Performance Considerations

### Image Handling
- Images are captured to external cache (temporary storage)
- Base64 encoding happens on IO dispatcher
- Coil handles image caching automatically

### API Calls
- 60-second timeout for long-running GPT requests
- Coroutines with `Dispatchers.IO` for background operations
- Token usage logging for cost monitoring

### UI Performance
- Lazy loading in lists (LazyColumn)
- Compose's built-in recomposition optimization
- Animations run on separate composition

---

## Future Improvements

1. **Dependency Injection**: Add Hilt for better testability
2. **Offline Support**: Room database for recipe caching
3. **StateFlow Migration**: Replace LiveData with StateFlow
4. **Use Cases**: Extract business logic into use case classes
5. **Unit Tests**: Add ViewModel and Repository tests
6. **UI Tests**: Add Compose UI tests
7. **Error Handling**: Implement proper error boundaries
8. **API Key Security**: Move to BuildConfig or secure storage
