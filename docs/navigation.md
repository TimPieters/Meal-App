# Navigation Documentation

This document details the navigation structure and implementation in Meal-App.

## Table of Contents

- [Overview](#overview)
- [Navigation Architecture](#navigation-architecture)
- [Route Definitions](#route-definitions)
- [NavGraph Implementation](#navgraph-implementation)
- [Navigation Patterns](#navigation-patterns)
- [Deep Linking](#deep-linking)
- [Navigation Best Practices](#navigation-best-practices)

---

## Overview

Meal-App uses **Jetpack Navigation Compose** for handling screen navigation. The app follows a single-activity architecture where all screens are composables managed by a central NavHost.

### Dependencies

```kotlin
// build.gradle.kts
implementation("androidx.navigation:navigation-compose:2.7.5")
```

---

## Navigation Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        MainActivity                              │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │                      NavHost                               │ │
│  │                                                           │ │
│  │  ┌─────────────┐   ┌─────────────┐   ┌─────────────────┐ │ │
│  │  │ Onboarding  │──▶│   Camera    │──▶│  ImagePreview   │ │ │
│  │  └─────────────┘   └─────────────┘   └────────┬────────┘ │ │
│  │                                               │           │ │
│  │                                               ▼           │ │
│  │  ┌─────────────┐   ┌─────────────┐   ┌─────────────────┐ │ │
│  │  │ CookAlong   │◀──│   Recipe    │◀──│   Ingredient    │ │ │
│  │  │    Mode     │   │   Screen    │   │    Screen       │ │ │
│  │  └─────────────┘   └──────┬──────┘   └────────┬────────┘ │ │
│  │                           │                   │           │ │
│  │                           └───────────────────┘           │ │
│  │                                   │                       │ │
│  │                           ┌───────▼───────┐               │ │
│  │                           │  MealScreen   │               │ │
│  │                           └───────────────┘               │ │
│  └───────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

---

## Route Definitions

### Screen Sealed Class

**Location**: `app/src/main/java/com/example/app/Navigation/NavGraph.kt`

```kotlin
sealed class Screen(val route: String) {
    object Onboarding : Screen("onboarding_screen")
    object Camera : Screen("camera_screen")
    object ImagePreview : Screen("image_preview_screen")
    object Ingredient : Screen("ingredient_screen")
    object Meal : Screen("meal_screen")
    object Recipe : Screen("recipe_screen/{mealId}") {
        fun createRoute(mealId: Int) = "recipe_screen/$mealId"
    }
    object CookAlong : Screen("cook_along_screen")
}
```

### Route Table

| Screen | Route | Parameters | Description |
|--------|-------|------------|-------------|
| Onboarding | `onboarding_screen` | None | Welcome carousel |
| Camera | `camera_screen` | None | Capture fridge photo |
| ImagePreview | `image_preview_screen` | None | Review captured image |
| Ingredient | `ingredient_screen` | None | Edit ingredients list |
| Meal | `meal_screen` | None | View generated recipes |
| Recipe | `recipe_screen/{mealId}` | `mealId: Int` | Recipe detail view |
| CookAlong | `cook_along_screen` | None | Step-by-step cooking |

---

## NavGraph Implementation

### Complete NavGraph

```kotlin
@Composable
fun NavGraph(
    navController: NavHostController,
    sharedViewModel: SharedViewModel
) {
    NavHost(
        navController = navController,
        startDestination = Screen.Onboarding.route
    ) {
        // Onboarding Screen
        composable(route = Screen.Onboarding.route) {
            OnboardingScreen(navController = navController)
        }

        // Camera Screen
        composable(route = Screen.Camera.route) {
            CameraScreen(
                navController = navController,
                sharedViewModel = sharedViewModel
            )
        }

        // Image Preview Screen
        composable(route = Screen.ImagePreview.route) {
            ImagePreviewScreen(
                navController = navController,
                sharedViewModel = sharedViewModel
            )
        }

        // Ingredient Screen
        composable(route = Screen.Ingredient.route) {
            IngredientScreen(
                navController = navController,
                sharedViewModel = sharedViewModel
            )
        }

        // Meal Screen
        composable(route = Screen.Meal.route) {
            MealScreen(
                navController = navController,
                sharedViewModel = sharedViewModel
            )
        }

        // Recipe Screen with parameter
        composable(
            route = Screen.Recipe.route,
            arguments = listOf(
                navArgument("mealId") {
                    type = NavType.IntType
                }
            )
        ) { backStackEntry ->
            val mealId = backStackEntry.arguments?.getInt("mealId") ?: 0
            RecipeScreen(
                navController = navController,
                sharedViewModel = sharedViewModel,
                mealId = mealId
            )
        }

        // Cook Along Mode Screen
        composable(route = Screen.CookAlong.route) {
            CookAlongModeScreen(
                navController = navController,
                sharedViewModel = sharedViewModel
            )
        }
    }
}
```

### MainActivity Integration

```kotlin
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            AppTheme {
                val navController = rememberNavController()
                val sharedViewModel: SharedViewModel = viewModel()

                Surface(
                    modifier = Modifier.fillMaxSize(),
                    color = MaterialTheme.colorScheme.background
                ) {
                    NavGraph(
                        navController = navController,
                        sharedViewModel = sharedViewModel
                    )
                }
            }
        }
    }
}
```

---

## Navigation Patterns

### 1. Simple Navigation

Navigate to a screen without parameters:

```kotlin
// Navigate forward
navController.navigate(Screen.Camera.route)

// Navigate and pop current screen from back stack
navController.navigate(Screen.Meal.route) {
    popUpTo(Screen.Ingredient.route) { inclusive = true }
}
```

### 2. Navigation with Parameters

Navigate to a screen with parameters:

```kotlin
// Using the createRoute helper
navController.navigate(Screen.Recipe.createRoute(mealId = 0))

// Or directly
navController.navigate("recipe_screen/0")
```

Receiving parameters in destination:

```kotlin
composable(
    route = "recipe_screen/{mealId}",
    arguments = listOf(
        navArgument("mealId") {
            type = NavType.IntType
            defaultValue = 0
        }
    )
) { backStackEntry ->
    val mealId = backStackEntry.arguments?.getInt("mealId") ?: 0
    RecipeScreen(mealId = mealId)
}
```

### 3. Back Navigation

```kotlin
// Simple back
navController.popBackStack()

// Back to specific destination
navController.popBackStack(
    route = Screen.Camera.route,
    inclusive = false
)
```

### 4. Conditional Navigation

```kotlin
// Navigate only if current destination allows it
if (navController.currentBackStackEntry?.destination?.route != Screen.Meal.route) {
    navController.navigate(Screen.Meal.route)
}
```

### 5. Navigation with State Clearing

```kotlin
// Navigate and clear back stack to start fresh
navController.navigate(Screen.Onboarding.route) {
    popUpTo(navController.graph.startDestinationId) {
        inclusive = true
    }
}
```

---

## Navigation Flow Examples

### Complete User Journey

```kotlin
// 1. Onboarding → Camera
@Composable
fun OnboardingScreen(navController: NavHostController) {
    Button(onClick = {
        navController.navigate(Screen.Camera.route)
    }) {
        Text("Get Started")
    }
}

// 2. Camera → ImagePreview (after capturing photo)
@Composable
fun CameraScreen(
    navController: NavHostController,
    sharedViewModel: SharedViewModel
) {
    val cameraLauncher = rememberLauncherForActivityResult(
        ActivityResultContracts.TakePicture()
    ) { success ->
        if (success) {
            sharedViewModel.setImageUri(imageUri)
            navController.navigate(Screen.ImagePreview.route)
        }
    }
}

// 3. ImagePreview → Ingredient (after API analysis)
@Composable
fun ImagePreviewScreen(
    navController: NavHostController,
    sharedViewModel: SharedViewModel
) {
    fun onSubmit() {
        // After successful API call
        sharedViewModel.setDetectedIngredients(ingredients)
        navController.navigate(Screen.Ingredient.route)
    }
}

// 4. Ingredient → Meal (after recipe generation)
@Composable
fun IngredientScreen(
    navController: NavHostController,
    sharedViewModel: SharedViewModel
) {
    fun onGenerateRecipes() {
        // After successful API call
        sharedViewModel.setGeneratedRecipes(recipes)
        navController.navigate(Screen.Meal.route)
    }
}

// 5. Meal → Recipe (select a recipe)
@Composable
fun MealScreen(
    navController: NavHostController,
    sharedViewModel: SharedViewModel
) {
    val recipes by sharedViewModel.generatedRecipes.observeAsState(emptyList())

    LazyColumn {
        itemsIndexed(recipes) { index, recipe ->
            MealCard(
                recipe = recipe,
                onClick = {
                    navController.navigate(Screen.Recipe.createRoute(index))
                }
            )
        }
    }
}

// 6. Recipe → CookAlong (start cooking)
@Composable
fun RecipeScreen(
    navController: NavHostController,
    sharedViewModel: SharedViewModel,
    mealId: Int
) {
    Button(onClick = {
        navController.navigate(Screen.CookAlong.route)
    }) {
        Text("Start Cook Along Mode")
    }
}
```

---

## Navigation State Handling

### Saving Navigation State

```kotlin
@Composable
fun AppNavigation() {
    val navController = rememberNavController()

    // Save/restore navigation state
    val navBackStackEntry by navController.currentBackStackEntryAsState()
    val currentRoute = navBackStackEntry?.destination?.route

    // React to route changes
    LaunchedEffect(currentRoute) {
        Log.d("Navigation", "Current route: $currentRoute")
    }

    NavHost(...)
}
```

### Handling Configuration Changes

The NavController automatically handles configuration changes (rotation, etc.) when created with `rememberNavController()`.

---

## Navigation Animations

### Custom Enter/Exit Animations

```kotlin
composable(
    route = Screen.Recipe.route,
    enterTransition = {
        slideIntoContainer(
            towards = AnimatedContentTransitionScope.SlideDirection.Left,
            animationSpec = tween(300)
        )
    },
    exitTransition = {
        slideOutOfContainer(
            towards = AnimatedContentTransitionScope.SlideDirection.Left,
            animationSpec = tween(300)
        )
    },
    popEnterTransition = {
        slideIntoContainer(
            towards = AnimatedContentTransitionScope.SlideDirection.Right,
            animationSpec = tween(300)
        )
    },
    popExitTransition = {
        slideOutOfContainer(
            towards = AnimatedContentTransitionScope.SlideDirection.Right,
            animationSpec = tween(300)
        )
    }
) {
    RecipeScreen(...)
}
```

### Fade Animations

```kotlin
composable(
    route = Screen.Onboarding.route,
    enterTransition = { fadeIn(animationSpec = tween(500)) },
    exitTransition = { fadeOut(animationSpec = tween(500)) }
) {
    OnboardingScreen(...)
}
```

---

## Deep Linking

### Configuration

```kotlin
composable(
    route = Screen.Recipe.route,
    arguments = listOf(
        navArgument("mealId") { type = NavType.IntType }
    ),
    deepLinks = listOf(
        navDeepLink {
            uriPattern = "mealapp://recipe/{mealId}"
        }
    )
) { backStackEntry ->
    RecipeScreen(...)
}
```

### AndroidManifest.xml

```xml
<activity
    android:name=".MainActivity"
    android:exported="true">
    <intent-filter>
        <action android:name="android.intent.action.MAIN" />
        <category android:name="android.intent.category.LAUNCHER" />
    </intent-filter>

    <!-- Deep link handling -->
    <intent-filter>
        <action android:name="android.intent.action.VIEW" />
        <category android:name="android.intent.category.DEFAULT" />
        <category android:name="android.intent.category.BROWSABLE" />
        <data
            android:host="recipe"
            android:scheme="mealapp" />
    </intent-filter>
</activity>
```

### Testing Deep Links

```bash
# Via ADB
adb shell am start -a android.intent.action.VIEW -d "mealapp://recipe/0"
```

---

## Navigation Best Practices

### 1. Use Type-Safe Routes

```kotlin
// Good - type-safe
sealed class Screen(val route: String) {
    object Recipe : Screen("recipe_screen/{mealId}") {
        fun createRoute(mealId: Int) = "recipe_screen/$mealId"
    }
}

// Usage
navController.navigate(Screen.Recipe.createRoute(mealId = 0))

// Avoid - string literals prone to typos
navController.navigate("recipe_screen/0")
```

### 2. Handle Back Press

```kotlin
@Composable
fun RecipeScreen(navController: NavHostController) {
    // Custom back press handling
    BackHandler {
        // Do something before navigating back
        navController.popBackStack()
    }
}
```

### 3. Prevent Multiple Navigation

```kotlin
fun NavController.navigateSafe(route: String) {
    val currentRoute = this.currentBackStackEntry?.destination?.route
    if (currentRoute != route) {
        this.navigate(route)
    }
}

// Usage
navController.navigateSafe(Screen.Meal.route)
```

### 4. Clear Sensitive Data on Navigation

```kotlin
navController.navigate(Screen.Onboarding.route) {
    popUpTo(Screen.Onboarding.route) {
        inclusive = true
    }
    // Clear ViewModel state
    launchSingleTop = true
}

// Also clear ViewModel
sharedViewModel.resetToInitialState()
```

### 5. Test Navigation

```kotlin
@Test
fun testNavigationToRecipe() {
    composeTestRule.setContent {
        val navController = rememberNavController()
        NavGraph(navController = navController, ...)
    }

    // Simulate navigation
    composeTestRule.onNodeWithText("Recipe 1").performClick()

    // Verify destination
    val currentRoute = navController.currentBackStackEntry?.destination?.route
    assertEquals("recipe_screen/0", currentRoute)
}
```

---

## Navigation Debugging

### Enable Logging

```kotlin
val navController = rememberNavController()

// Log all navigation events
navController.addOnDestinationChangedListener { _, destination, arguments ->
    Log.d("Navigation", "Navigated to: ${destination.route}")
    Log.d("Navigation", "Arguments: $arguments")
}
```

### Inspect Back Stack

```kotlin
// Print entire back stack
navController.backQueue.forEach { entry ->
    Log.d("BackStack", "Entry: ${entry.destination.route}")
}
```

---

## Summary

| Pattern | Use Case |
|---------|----------|
| `navigate(route)` | Simple forward navigation |
| `navigate(route) { popUpTo(...) }` | Navigate with back stack manipulation |
| `popBackStack()` | Go back one screen |
| `popBackStack(route, inclusive)` | Go back to specific screen |
| Deep Links | External app launch to specific screen |
| Arguments | Pass data between screens |
