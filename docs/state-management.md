# State Management Documentation

This document details the state management approach used in Meal-App.

## Table of Contents

- [Overview](#overview)
- [SharedViewModel](#sharedviewmodel)
- [State Properties](#state-properties)
- [State Operations](#state-operations)
- [Data Flow](#data-flow)
- [Observing State in Compose](#observing-state-in-compose)
- [Best Practices](#best-practices)

---

## Overview

Meal-App uses a **centralized state management** approach with a single `SharedViewModel` that holds all app-wide state. This pattern is similar to a simplified Redux store.

### Why Single ViewModel?

| Pros | Cons |
|------|------|
| Simple data sharing between screens | Can become large in complex apps |
| Single source of truth | Less modular |
| Easy to debug state | Harder to test in isolation |
| Works well with Navigation Compose | Memory usage with many observers |

For an app of this size, a single SharedViewModel is appropriate and keeps the codebase simple.

---

## SharedViewModel

**Location**: `app/src/main/java/com/example/app/SharedViewModel.kt`

### Class Definition

```kotlin
class SharedViewModel : ViewModel() {

    // ============================================
    // IMAGE STATE
    // ============================================

    private val _capturedImageUri = MutableLiveData<Uri?>()
    val capturedImageUri: LiveData<Uri?> = _capturedImageUri

    // ============================================
    // INGREDIENTS STATE
    // ============================================

    private val _ingredients = MutableLiveData<MutableList<String>>(mutableListOf())
    val ingredients: LiveData<MutableList<String>> = _ingredients

    private val _isDetectingIngredients = MutableLiveData(false)
    val isDetectingIngredients: LiveData<Boolean> = _isDetectingIngredients

    // ============================================
    // RECIPES STATE
    // ============================================

    private val _generatedRecipes = MutableLiveData<List<Recipe>>(emptyList())
    val generatedRecipes: LiveData<List<Recipe>> = _generatedRecipes

    private val _isGeneratingRecipes = MutableLiveData(false)
    val isGeneratingRecipes: LiveData<Boolean> = _isGeneratingRecipes

    // ============================================
    // SELECTED RECIPE STATE
    // ============================================

    private val _selectedRecipeIndex = MutableLiveData<Int?>()
    val selectedRecipeIndex: LiveData<Int?> = _selectedRecipeIndex

    // ... methods below
}
```

---

## State Properties

### Image State

| Property | Type | Purpose |
|----------|------|---------|
| `capturedImageUri` | `LiveData<Uri?>` | URI of the captured fridge photo |

### Ingredients State

| Property | Type | Purpose |
|----------|------|---------|
| `ingredients` | `LiveData<MutableList<String>>` | List of detected/edited ingredients |
| `isDetectingIngredients` | `LiveData<Boolean>` | Loading state during image analysis |

### Recipes State

| Property | Type | Purpose |
|----------|------|---------|
| `generatedRecipes` | `LiveData<List<Recipe>>` | List of AI-generated recipes |
| `isGeneratingRecipes` | `LiveData<Boolean>` | Loading state during recipe generation |
| `selectedRecipeIndex` | `LiveData<Int?>` | Index of selected recipe for detail view |

---

## State Operations

### Image Operations

```kotlin
// Set the captured image URI
fun setImageUri(uri: Uri?) {
    _capturedImageUri.value = uri
}

// Clear the image
fun clearImage() {
    _capturedImageUri.value = null
}
```

### Ingredient Operations

```kotlin
// Set all detected ingredients
fun setDetectedIngredients(ingredientList: List<String>) {
    _ingredients.value = ingredientList.toMutableList()
}

// Add a single ingredient
fun addIngredient(ingredient: String) {
    val currentList = _ingredients.value ?: mutableListOf()
    if (ingredient.isNotBlank() && !currentList.contains(ingredient)) {
        currentList.add(ingredient)
        _ingredients.value = currentList
    }
}

// Remove an ingredient by index
fun removeIngredient(index: Int) {
    val currentList = _ingredients.value ?: mutableListOf()
    if (index in currentList.indices) {
        currentList.removeAt(index)
        _ingredients.value = currentList
    }
}

// Update an ingredient at index
fun updateIngredient(index: Int, newValue: String) {
    val currentList = _ingredients.value ?: mutableListOf()
    if (index in currentList.indices && newValue.isNotBlank()) {
        currentList[index] = newValue
        _ingredients.value = currentList
    }
}

// Clear all ingredients
fun clearIngredients() {
    _ingredients.value = mutableListOf()
}
```

### Loading State Operations

```kotlin
// Set ingredient detection loading state
fun setIsDetectingIngredients(isDetecting: Boolean) {
    _isDetectingIngredients.value = isDetecting
}

// Set recipe generation loading state
fun setIsGeneratingRecipes(isGenerating: Boolean) {
    _isGeneratingRecipes.value = isGenerating
}
```

### Recipe Operations

```kotlin
// Set generated recipes
fun setGeneratedRecipes(recipes: List<Recipe>) {
    _generatedRecipes.value = recipes
}

// Get recipe by index
fun getRecipeByIndex(index: Int): Recipe? {
    return _generatedRecipes.value?.getOrNull(index)
}

// Select a recipe for detail view
fun selectRecipe(index: Int) {
    _selectedRecipeIndex.value = index
}

// Get currently selected recipe
fun getSelectedRecipe(): Recipe? {
    val index = _selectedRecipeIndex.value ?: return null
    return getRecipeByIndex(index)
}

// Parse JSON response into Recipe objects
fun parseRecipes(jsonString: String): List<Recipe> {
    return try {
        val gson = Gson()
        val type = object : TypeToken<List<Recipe>>() {}.type
        gson.fromJson(jsonString, type)
    } catch (e: Exception) {
        Log.e("SharedViewModel", "Recipe parsing failed: ${e.message}")
        emptyList()
    }
}
```

### Complete Recipe Generation Flow

```kotlin
fun generateRecipes(
    repository: OpenAIRepository,
    onComplete: () -> Unit,
    onError: (String) -> Unit
) {
    viewModelScope.launch {
        _isGeneratingRecipes.value = true

        try {
            val ingredientList = _ingredients.value ?: emptyList()

            val response = withContext(Dispatchers.IO) {
                repository.generateRecipes(ingredientList)
            }

            val recipes = parseRecipes(response)
            _generatedRecipes.value = recipes

            withContext(Dispatchers.Main) {
                onComplete()
            }
        } catch (e: Exception) {
            withContext(Dispatchers.Main) {
                onError(e.message ?: "Unknown error")
            }
        } finally {
            _isGeneratingRecipes.value = false
        }
    }
}
```

---

## Data Flow

### Complete App State Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                        SharedViewModel                           │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐  │
│  │capturedImage │  │ ingredients  │  │  generatedRecipes    │  │
│  │    Uri       │  │    List      │  │       List           │  │
│  └──────┬───────┘  └──────┬───────┘  └──────────┬───────────┘  │
│         │                 │                      │              │
│  ┌──────┴───────┐  ┌──────┴───────┐  ┌──────────┴───────────┐  │
│  │isDetecting   │  │isGenerating  │  │selectedRecipeIndex   │  │
│  │Ingredients   │  │  Recipes     │  │                      │  │
│  └──────────────┘  └──────────────┘  └──────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
         │                 │                      │
         │                 │                      │
         ▼                 ▼                      ▼
┌─────────────┐  ┌──────────────┐  ┌───────────────────────────┐
│ImagePreview │  │ Ingredient   │  │    MealScreen             │
│  Screen     │  │   Screen     │  │    RecipeScreen           │
│             │  │              │  │    CookAlongMode          │
└─────────────┘  └──────────────┘  └───────────────────────────┘
```

### State Transition Diagram

```
[Initial State]
    │
    ├── capturedImageUri: null
    ├── ingredients: []
    ├── generatedRecipes: []
    ├── isDetectingIngredients: false
    └── isGeneratingRecipes: false

        │ User captures photo
        ▼

[Image Captured]
    │
    ├── capturedImageUri: content://...
    ├── ingredients: []
    └── (others unchanged)

        │ User submits for analysis
        ▼

[Detecting Ingredients]
    │
    ├── isDetectingIngredients: true
    └── (others unchanged)

        │ API returns ingredients
        ▼

[Ingredients Detected]
    │
    ├── ingredients: ["Eggs", "Milk", "Cheese", ...]
    ├── isDetectingIngredients: false
    └── (others unchanged)

        │ User generates recipes
        ▼

[Generating Recipes]
    │
    ├── isGeneratingRecipes: true
    └── (others unchanged)

        │ API returns recipes
        ▼

[Recipes Generated]
    │
    ├── generatedRecipes: [Recipe1, Recipe2, ...]
    ├── isGeneratingRecipes: false
    └── (others unchanged)

        │ User selects recipe
        ▼

[Recipe Selected]
    │
    └── selectedRecipeIndex: 0 (or 1, 2, etc.)
```

---

## Observing State in Compose

### Basic Observation

```kotlin
@Composable
fun IngredientScreen(
    viewModel: SharedViewModel = viewModel()
) {
    // Observe LiveData as Compose State
    val ingredients by viewModel.ingredients.observeAsState(mutableListOf())
    val isLoading by viewModel.isDetectingIngredients.observeAsState(false)

    // UI updates automatically when state changes
    if (isLoading) {
        LoadingScreen()
    } else {
        LazyColumn {
            items(ingredients) { ingredient ->
                IngredientCard(ingredient = ingredient)
            }
        }
    }
}
```

### With Navigation

```kotlin
@Composable
fun AppNavigation() {
    val navController = rememberNavController()

    // Single instance shared across all screens
    val sharedViewModel: SharedViewModel = viewModel()

    NavHost(
        navController = navController,
        startDestination = "onboarding"
    ) {
        composable("camera") {
            CameraScreen(
                navController = navController,
                sharedViewModel = sharedViewModel
            )
        }

        composable("ingredients") {
            IngredientScreen(
                navController = navController,
                sharedViewModel = sharedViewModel
            )
        }

        composable("meals") {
            MealScreen(
                navController = navController,
                sharedViewModel = sharedViewModel
            )
        }

        composable("recipe/{mealId}") { backStackEntry ->
            val mealId = backStackEntry.arguments?.getString("mealId")?.toIntOrNull() ?: 0
            sharedViewModel.selectRecipe(mealId)

            RecipeScreen(
                navController = navController,
                sharedViewModel = sharedViewModel
            )
        }
    }
}
```

### Derived State

```kotlin
@Composable
fun MealScreen(viewModel: SharedViewModel) {
    val recipes by viewModel.generatedRecipes.observeAsState(emptyList())

    // Derived state - computed from base state
    val hasRecipes by remember {
        derivedStateOf { recipes.isNotEmpty() }
    }

    val recipeCount by remember {
        derivedStateOf { recipes.size }
    }

    if (hasRecipes) {
        Text("Generated $recipeCount recipes!")
        RecipeList(recipes = recipes)
    } else {
        EmptyState()
    }
}
```

---

## Best Practices

### 1. Immutable Public State

Always expose immutable `LiveData`, never `MutableLiveData`:

```kotlin
// Good
private val _ingredients = MutableLiveData<List<String>>()
val ingredients: LiveData<List<String>> = _ingredients

// Bad - exposes mutable state
val ingredients = MutableLiveData<List<String>>()
```

### 2. State Updates on Main Thread

LiveData should be updated on the main thread:

```kotlin
// Good
viewModelScope.launch {
    val result = withContext(Dispatchers.IO) {
        repository.fetchData()
    }
    _data.value = result // Main thread
}

// Also good - postValue is thread-safe
viewModelScope.launch(Dispatchers.IO) {
    val result = repository.fetchData()
    _data.postValue(result) // Any thread
}
```

### 3. Null Safety

Handle null states gracefully:

```kotlin
@Composable
fun ImagePreview(viewModel: SharedViewModel) {
    val imageUri by viewModel.capturedImageUri.observeAsState()

    // Handle null case
    imageUri?.let { uri ->
        AsyncImage(model = uri, ...)
    } ?: run {
        PlaceholderImage()
    }
}
```

### 4. Loading States

Always pair data operations with loading states:

```kotlin
fun loadData() {
    _isLoading.value = true

    viewModelScope.launch {
        try {
            val data = repository.fetchData()
            _data.value = data
        } catch (e: Exception) {
            _error.value = e.message
        } finally {
            _isLoading.value = false
        }
    }
}
```

### 5. State Cleanup

Reset state when appropriate:

```kotlin
fun resetToInitialState() {
    _capturedImageUri.value = null
    _ingredients.value = mutableListOf()
    _generatedRecipes.value = emptyList()
    _isDetectingIngredients.value = false
    _isGeneratingRecipes.value = false
    _selectedRecipeIndex.value = null
}

// Call when user wants to start over
fun startNewSession() {
    resetToInitialState()
}
```

---

## Data Models

### Recipe

```kotlin
data class Recipe(
    val name: String,
    val description: String,
    val ingredients: List<Ingredient>,
    val instructions: List<Instruction>,
    val estimated_total_time: String,
    val difficulty: String,
    val serving_size: Int,
    val nutritional_info: String
)
```

### Ingredient

```kotlin
data class Ingredient(
    val name: String,
    val quantity: String
)
```

### Instruction

```kotlin
data class Instruction(
    val step: String,
    val approximate_time: String
)
```

---

## Testing State

### ViewModel Unit Test Example

```kotlin
class SharedViewModelTest {

    @get:Rule
    val instantTaskExecutorRule = InstantTaskExecutorRule()

    private lateinit var viewModel: SharedViewModel

    @Before
    fun setup() {
        viewModel = SharedViewModel()
    }

    @Test
    fun `setDetectedIngredients updates ingredients list`() {
        // Given
        val ingredients = listOf("Eggs", "Milk", "Cheese")

        // When
        viewModel.setDetectedIngredients(ingredients)

        // Then
        assertEquals(ingredients, viewModel.ingredients.value)
    }

    @Test
    fun `addIngredient appends to existing list`() {
        // Given
        viewModel.setDetectedIngredients(listOf("Eggs"))

        // When
        viewModel.addIngredient("Milk")

        // Then
        assertEquals(listOf("Eggs", "Milk"), viewModel.ingredients.value)
    }

    @Test
    fun `removeIngredient removes at correct index`() {
        // Given
        viewModel.setDetectedIngredients(listOf("Eggs", "Milk", "Cheese"))

        // When
        viewModel.removeIngredient(1)

        // Then
        assertEquals(listOf("Eggs", "Cheese"), viewModel.ingredients.value)
    }
}
```

---

## Future Improvements

1. **Migrate to StateFlow**: More Compose-native approach
2. **Add Use Cases**: Extract business logic from ViewModel
3. **Dependency Injection**: Use Hilt for ViewModel creation
4. **Persist State**: Save state across app restarts
5. **Add Error State**: Dedicated error handling in state
