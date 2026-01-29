# Screens Documentation

This document provides detailed documentation for every screen in the Meal-App application.

## Table of Contents

- [Screen Overview](#screen-overview)
- [OnboardingScreen](#onboardingscreen)
- [CameraScreen](#camerascreen)
- [ImagePreviewScreen](#imagepreviewscreen)
- [IngredientLoadingScreen](#ingredientloadingscreen)
- [IngredientScreen](#ingredientscreen)
- [MealLoadingScreen](#mealloadingscreen)
- [MealScreen](#mealscreen)
- [RecipeScreen](#recipescreen)
- [CookAlongModeScreen](#cookalongmodescreen)

---

## Screen Overview

```
┌──────────────────────────────────────────────────────────────┐
│                     APP NAVIGATION FLOW                       │
│                                                              │
│  ┌─────────────┐                                             │
│  │ Onboarding  │  3-page carousel introduction               │
│  └──────┬──────┘                                             │
│         │                                                    │
│  ┌──────▼──────┐                                             │
│  │   Camera    │  Capture fridge photo                       │
│  └──────┬──────┘                                             │
│         │                                                    │
│  ┌──────▼──────┐  ┌─────────────────┐                       │
│  │   Image     │──│   Ingredient    │  AI analyzing image    │
│  │   Preview   │  │   Loading       │                       │
│  └──────┬──────┘  └─────────────────┘                       │
│         │                                                    │
│  ┌──────▼──────┐  ┌─────────────────┐                       │
│  │ Ingredients │──│     Meal        │  AI generating recipes │
│  │             │  │   Loading       │                       │
│  └──────┬──────┘  └─────────────────┘                       │
│         │                                                    │
│  ┌──────▼──────┐                                             │
│  │    Meal     │  List of generated recipes                  │
│  │   Screen    │                                             │
│  └──────┬──────┘                                             │
│         │                                                    │
│  ┌──────▼──────┐                                             │
│  │   Recipe    │  Detailed recipe view                       │
│  │   Screen    │                                             │
│  └──────┬──────┘                                             │
│         │                                                    │
│  ┌──────▼──────┐                                             │
│  │ Cook Along  │  Step-by-step cooking guide                 │
│  │    Mode     │                                             │
│  └─────────────┘                                             │
└──────────────────────────────────────────────────────────────┘
```

---

## OnboardingScreen

**File**: `app/src/main/java/com/example/app/UIUX/screens/OnboardingScreen.kt`

### Purpose
Welcome screen that introduces the app's functionality through an animated carousel.

### UI Components

```
┌─────────────────────────────────────┐
│                                     │
│         [Skip Button]               │
│                                     │
│     ┌───────────────────────┐       │
│     │                       │       │
│     │   Lottie Animation    │       │
│     │                       │       │
│     └───────────────────────┘       │
│                                     │
│        "Page Title"                 │
│      "Page Description"             │
│                                     │
│          ● ○ ○                      │
│      [indicator dots]               │
│                                     │
│    [Back]            [Next]         │
│                                     │
└─────────────────────────────────────┘
```

### Pages

| Page | Title | Description | Animation |
|------|-------|-------------|-----------|
| 1 | "Take a picture of your Fridge" | "Open your fridge, and snap a picture of its contents. Our app will automatically detect the ingredients inside." | `camera_animation.json` |
| 2 | "Let AI generate Meals" | "Using advanced AI, we'll analyze your ingredients and suggest delicious meal options tailored to what you have." | `generate_meals_animation.json` |
| 3 | "Start Cooking!" | "Pick a recipe and follow step-by-step instructions to create your meal. Enjoy home-cooked food with minimal effort!" | `cooking_animation.json` |

### Key Features

- **Horizontal Pager**: Swipeable carousel using Accompanist Pager
- **Animated Transitions**: Smooth page transitions
- **Indicator Dots**: Visual progress indicator
- **Skip Button**: Jump directly to Camera screen
- **Responsive Navigation**: Back/Next buttons with context-aware behavior

### Navigation
- **Next** on last page → `camera_screen`
- **Skip** → `camera_screen`

### Code Snippet

```kotlin
@Composable
fun OnboardingScreen(navController: NavHostController) {
    val pages = listOf(
        OnboardingPage(
            title = "Take a picture of your Fridge",
            description = "Open your fridge...",
            animationRes = R.raw.camera_animation
        ),
        // ... more pages
    )

    HorizontalPager(count = pages.size, state = pagerState) { page ->
        OnboardingPageContent(pages[page])
    }
}
```

---

## CameraScreen

**File**: `app/src/main/java/com/example/app/UIUX/screens/CameraScreen.kt`

### Purpose
Main screen for capturing a photo of the user's fridge.

### UI Components

```
┌─────────────────────────────────────┐
│  [←]                    [Profile]   │
│                                     │
│                                     │
│        ┌─────────────────┐          │
│        │                 │          │
│        │   Fridge Icon   │          │
│        │   (Circular)    │          │
│        │                 │          │
│        └─────────────────┘          │
│                                     │
│     📷  ────▶  🤖  ────▶  🍳        │
│   Camera      AI      Recipe        │
│                                     │
│                                     │
│  ┌─────────────────────────────────┐│
│  │   Capture Image From Camera    ││
│  └─────────────────────────────────┘│
│                                     │
└─────────────────────────────────────┘
```

### Key Features

- **Process Visualization**: 3-step indicator (Camera → AI → Recipe)
- **Camera Integration**: Uses Android's camera via `ActivityResultContracts.TakePicture`
- **Permission Handling**: Requests camera permission if not granted
- **Image Storage**: Saves to external cache directory

### State Management

```kotlin
var imageUri by remember { mutableStateOf<Uri?>(null) }
var capturedImageUri by remember { mutableStateOf<Uri?>(null) }

val cameraLauncher = rememberLauncherForActivityResult(
    ActivityResultContracts.TakePicture()
) { success ->
    if (success) {
        capturedImageUri = imageUri
        sharedViewModel.setImageUri(capturedImageUri)
        navController.navigate(Screen.ImagePreview.route)
    }
}
```

### Navigation
- **Back** → `onboarding_screen`
- **Capture Success** → `image_preview_screen`

---

## ImagePreviewScreen

**File**: `app/src/main/java/com/example/app/UIUX/screens/ImagePreviewScreen.kt`

### Purpose
Displays the captured fridge image for confirmation before AI analysis.

### UI Components

```
┌─────────────────────────────────────┐
│  [←]                    [Profile]   │
│                                     │
│       Step 1 of 3                   │
│  ████████░░░░░░░░░░░░░░░░░░░░░░░░  │
│                                     │
│     ┌─────────────────────┐         │
│     │                     │         │
│     │   Captured Image    │         │
│     │   (Framed View)     │         │
│     │                     │         │
│     └─────────────────────┘         │
│                                     │
│                                     │
│  ┌─────────────────────────────────┐│
│  │           Submit                ││
│  └─────────────────────────────────┘│
│                                     │
└─────────────────────────────────────┘

        │ Loading Overlay │
        ▼                 ▼
┌─────────────────────────────────────┐
│    IngredientLoadingScreen          │
│    (Full screen overlay)            │
└─────────────────────────────────────┘
```

### Key Features

- **Segmented Progress Bar**: Shows current step (1 of 3)
- **Image Preview**: Displays captured photo in styled frame
- **Loading State**: Shows `IngredientLoadingScreen` during API call
- **API Integration**: Sends image to OpenAI for ingredient detection

### API Flow

```kotlin
val submitImage: () -> Unit = {
    isLoading = true
    CoroutineScope(Dispatchers.IO).launch {
        val base64Image = encodeImageToBase64(context, imageUri!!)
        val response = repository.sendImageToOpenAI(base64Image)

        withContext(Dispatchers.Main) {
            // Parse comma-separated ingredients
            val ingredientsList = response.split(",")
                .map { it.trim().capitalize() }
            sharedViewModel.setDetectedIngredients(ingredientsList)
            navController.navigate(Screen.Ingredient.route)
        }
    }
}
```

### Navigation
- **Back** → `camera_screen`
- **Submit Success** → `ingredient_screen`

---

## IngredientLoadingScreen

**File**: `app/src/main/java/com/example/app/UIUX/screens/IngredientLoadingScreen.kt`

### Purpose
Animated loading screen shown while AI analyzes the fridge image.

### UI Components

```
┌─────────────────────────────────────┐
│                                     │
│                                     │
│     ┌───────────────────────┐       │
│     │                       │       │
│     │   Lottie Animation    │       │
│     │   (Camera scanning)   │       │
│     │                       │       │
│     └───────────────────────┘       │
│                                     │
│     "Detecting ingredients..."      │
│         (animated text)             │
│                                     │
│                                     │
└─────────────────────────────────────┘
```

### Loading Messages

Messages cycle every 2 seconds with fade animations:

1. "Looking at picture..."
2. "Scanning fridge..."
3. "Detecting ingredients..."
4. "Preparing ingredient list..."
5. "Done!"

### Animation Details

```kotlin
@Composable
fun IngredientLoadingScreen() {
    var currentMessageIndex by remember { mutableStateOf(0) }

    LaunchedEffect(Unit) {
        while (true) {
            delay(2000)
            currentMessageIndex = (currentMessageIndex + 1) % messages.size
        }
    }

    AnimatedContent(
        targetState = currentMessageIndex,
        transitionSpec = {
            fadeIn() + slideInVertically() with fadeOut() + slideOutVertically()
        }
    ) { index ->
        Text(messages[index])
    }
}
```

---

## IngredientScreen

**File**: `app/src/main/java/com/example/app/UIUX/screens/IngredientScreen.kt`

### Purpose
Allows users to review, edit, add, or remove detected ingredients.

### UI Components

```
┌─────────────────────────────────────┐
│  [←]                    [Profile]   │
│                                     │
│       Step 2 of 3                   │
│  ████████████████░░░░░░░░░░░░░░░░  │
│                                     │
│  Detected Ingredients:              │
│                                     │
│  ┌─────────────────────────────────┐│
│  │ Tomatoes           [Edit] [X]  ││
│  ├─────────────────────────────────┤│
│  │ Cheese             [Edit] [X]  ││
│  ├─────────────────────────────────┤│
│  │ Lettuce            [Edit] [X]  ││
│  ├─────────────────────────────────┤│
│  │ Eggs               [Edit] [X]  ││
│  └─────────────────────────────────┘│
│                                     │
│  ┌────────────────────┐ [Add]       │
│  │ Add ingredient...  │             │
│  └────────────────────┘             │
│                                     │
│  ┌─────────────────────────────────┐│
│  │       Generate Recipes          ││
│  └─────────────────────────────────┘│
└─────────────────────────────────────┘
```

### Key Features

- **Ingredient List**: Scrollable list of detected ingredients
- **Edit Functionality**: Dialog to modify ingredient names
- **Delete Functionality**: Remove unwanted ingredients
- **Add New**: Input field to add missing ingredients
- **Generate Button**: Triggers recipe generation

### Ingredient Card Component

```kotlin
@Composable
fun IngredientCard(
    ingredient: String,
    onEdit: () -> Unit,
    onDelete: () -> Unit
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(8.dp),
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Text(ingredient)
        Row {
            IconButton(onClick = onEdit) {
                Icon(Icons.Default.Edit, "Edit")
            }
            IconButton(onClick = onDelete) {
                Icon(Icons.Default.Delete, "Delete")
            }
        }
    }
}
```

### Edit Dialog

```kotlin
@Composable
fun EditIngredientDialog(
    ingredient: String,
    onConfirm: (String) -> Unit,
    onDismiss: () -> Unit
) {
    var editedText by remember { mutableStateOf(ingredient) }

    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text("Edit Ingredient") },
        text = {
            OutlinedTextField(
                value = editedText,
                onValueChange = { editedText = it }
            )
        },
        confirmButton = {
            Button(onClick = { onConfirm(editedText) }) {
                Text("Save")
            }
        }
    )
}
```

### Navigation
- **Back** → `image_preview_screen`
- **Generate Success** → `meal_screen`

---

## MealLoadingScreen

**File**: `app/src/main/java/com/example/app/UIUX/screens/MealLoadingScreen.kt`

### Purpose
Animated loading screen shown while AI generates recipes.

### Loading Messages

Messages cycle to show AI "thinking process":

1. "Checking out ingredients..."
2. "Taking into account preferences..."
3. "Taking into account cuisine..."
4. "Taking into account difficulty..."
5. "Taking into account serving size..."
6. "Taking into account nutritional profile..."
7. "I now have a good idea!"
8. "Generating recipes..."
9. "Done!"

### Animation
Uses `generate_meals_animation.json` Lottie animation showing AI processing.

---

## MealScreen

**File**: `app/src/main/java/com/example/app/UIUX/screens/MealScreen.kt`

### Purpose
Displays the list of AI-generated recipes.

### UI Components

```
┌─────────────────────────────────────┐
│  [←]                    [Profile]   │
│                                     │
│       Step 3 of 3                   │
│  ████████████████████████████████  │
│                                     │
│  Generated Recipes:                 │
│                                     │
│  ┌─────────────────────────────────┐│
│  │ 🍝 Pasta Primavera              ││
│  │ ⏱ 30 min | ⚡ Easy | 👤 4      ││
│  │ Low-cal, High-protein       [→] ││
│  └─────────────────────────────────┘│
│                                     │
│  ┌─────────────────────────────────┐│
│  │ 🥗 Garden Salad                 ││
│  │ ⏱ 15 min | ⚡ Easy | 👤 2      ││
│  │ Vegetarian, Fresh           [→] ││
│  └─────────────────────────────────┘│
│                                     │
│  ┌─────────────────────────────────┐│
│  │ 🍳 Veggie Omelette              ││
│  │ ⏱ 20 min | ⚡ Medium | 👤 2    ││
│  │ High-protein, Keto          [→] ││
│  └─────────────────────────────────┘│
│                                     │
└─────────────────────────────────────┘
```

### MealCard Component

```kotlin
@Composable
fun MealCard(
    recipe: Recipe,
    onClick: () -> Unit
) {
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
            .padding(8.dp),
        elevation = CardDefaults.cardElevation(4.dp)
    ) {
        Row(
            modifier = Modifier.padding(16.dp),
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Column {
                Text(
                    text = recipe.name,
                    style = MaterialTheme.typography.titleMedium
                )
                Row {
                    Text("⏱ ${recipe.estimated_total_time}")
                    Text(" | ⚡ ${recipe.difficulty}")
                    Text(" | 👤 ${recipe.serving_size}")
                }
                Text(recipe.nutritional_info)
            }
            Icon(Icons.Default.ArrowForward, "View Recipe")
        }
    }
}
```

### Navigation
- **Back** → `ingredient_screen`
- **Card Click** → `recipe_screen/{mealId}`

---

## RecipeScreen

**File**: `app/src/main/java/com/example/app/UIUX/screens/RecipeScreen.kt`

### Purpose
Detailed view of a selected recipe with ingredients, steps, and Cook Along mode.

### UI Components

```
┌─────────────────────────────────────┐
│  [←]                          [♥]   │
│                                     │
│  ┌─────────────────────────────────┐│
│  │                                 ││
│  │      Recipe Hero Image          ││
│  │      (Parallax Scroll)          ││
│  │                                 ││
│  └─────────────────────────────────┘│
│                                     │
│  Pasta Primavera                    │
│                                     │
│  ┌──────┬──────┬──────┬──────────┐ │
│  │ 👤 4 │⏱ 30m│⚡Easy│ Low-cal   │ │
│  └──────┴──────┴──────┴──────────┘ │
│                                     │
│  "A delicious pasta dish..."        │
│                                     │
│  ┌────────────┬────────────┐        │
│  │ Ingredients│   Steps    │        │
│  └────────────┴────────────┘        │
│                                     │
│  ┌─────┬─────┬─────┐               │
│  │🍅   │🧀   │🥬   │               │
│  │Tomato│Cheese│Lettuce│            │
│  ├─────┼─────┼─────┤               │
│  │🥚   │🧈   │🧄   │               │
│  │Eggs │Butter│Garlic│              │
│  └─────┴─────┴─────┘               │
│                                     │
│  ┌─────────────────────────────────┐│
│  │       Start Cook Along          ││
│  └─────────────────────────────────┘│
└─────────────────────────────────────┘
```

### Key Sections

#### 1. Basic Info Section

```kotlin
@Composable
fun BasicInfo(recipe: Recipe) {
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceEvenly
    ) {
        InfoItem(icon = "👤", value = "${recipe.serving_size}")
        InfoItem(icon = "⏱", value = recipe.estimated_total_time)
        InfoItem(icon = "⚡", value = recipe.difficulty)
        InfoItem(icon = "🥗", value = recipe.nutritional_info)
    }
}
```

#### 2. Tab Section (Ingredients/Steps)

```kotlin
@Composable
fun TabSection(recipe: Recipe) {
    var selectedTab by remember { mutableStateOf(0) }
    val tabs = listOf("Ingredients", "Steps")

    TabRow(selectedTabIndex = selectedTab) {
        tabs.forEachIndexed { index, title ->
            Tab(
                selected = selectedTab == index,
                onClick = { selectedTab = index },
                text = { Text(title) }
            )
        }
    }

    when (selectedTab) {
        0 -> IngredientsGrid(recipe.ingredients)
        1 -> StepsList(recipe.instructions)
    }
}
```

#### 3. Ingredients Grid (3 columns)

```kotlin
@Composable
fun IngredientsGrid(ingredients: List<Ingredient>) {
    LazyVerticalGrid(
        columns = GridCells.Fixed(3),
        modifier = Modifier.fillMaxWidth()
    ) {
        items(ingredients) { ingredient ->
            IngredientCard(ingredient)
        }
    }
}

@Composable
fun IngredientCard(ingredient: Ingredient) {
    Column(
        horizontalAlignment = Alignment.CenterHorizontally,
        modifier = Modifier.padding(8.dp)
    ) {
        Image(
            painter = painterResource(getIngredientImage(ingredient.name)),
            contentDescription = ingredient.name
        )
        Text(ingredient.name)
        Text(ingredient.quantity, style = MaterialTheme.typography.bodySmall)
    }
}
```

#### 4. Steps List

```kotlin
@Composable
fun StepsList(instructions: List<Instruction>) {
    Column {
        instructions.forEachIndexed { index, instruction ->
            StepCard(
                stepNumber = index + 1,
                instruction = instruction
            )
        }
    }
}

@Composable
fun StepCard(stepNumber: Int, instruction: Instruction) {
    Card(modifier = Modifier.padding(8.dp)) {
        Row(modifier = Modifier.padding(16.dp)) {
            Text(
                text = "$stepNumber",
                style = MaterialTheme.typography.headlineMedium
            )
            Column(modifier = Modifier.padding(start = 16.dp)) {
                Text(instruction.step)
                Text(
                    text = "⏱ ${instruction.approximate_time}",
                    style = MaterialTheme.typography.bodySmall
                )
            }
        }
    }
}
```

### Navigation
- **Back** → `meal_screen`
- **Cook Along** → `cook_along_screen`

---

## CookAlongModeScreen

**File**: `app/src/main/java/com/example/app/UIUX/screens/CookAlongModeScreen.kt`

### Purpose
Interactive step-by-step cooking guide with timers and animations.

### UI Components

```
┌─────────────────────────────────────┐
│  [←]           Step 2 of 8          │
│                                     │
│     ┌───────────────────────┐       │
│     │                       │       │
│     │   Contextual Lottie   │       │
│     │   Animation           │       │
│     │   (cutting/stirring)  │       │
│     │                       │       │
│     └───────────────────────┘       │
│                                     │
│  "Dice the tomatoes into small      │
│   cubes. This should take about     │
│   3 minutes."                       │
│                                     │
│        ┌─────────────┐              │
│        │    3:00     │              │
│        │   ╭─────╮   │              │
│        │   │     │   │              │
│        │   ╰─────╯   │              │
│        │  [▶ Start]  │              │
│        └─────────────┘              │
│                                     │
│     [← Prev]        [Next →]        │
│                                     │
└─────────────────────────────────────┘
```

### Key Features

#### 1. Contextual Animations

```kotlin
@Composable
fun getAnimationForStep(stepText: String): Int {
    return when {
        stepText.contains("cut", ignoreCase = true) ||
        stepText.contains("dice", ignoreCase = true) ||
        stepText.contains("chop", ignoreCase = true) -> R.raw.cutting_animation

        stepText.contains("stir", ignoreCase = true) ||
        stepText.contains("mix", ignoreCase = true) -> R.raw.stirring_animation

        else -> R.raw.cooking_animation
    }
}
```

#### 2. Timer System

```kotlin
@Composable
fun StepTimer(
    totalSeconds: Int,
    isRunning: Boolean,
    onToggle: () -> Unit
) {
    var remainingSeconds by remember { mutableStateOf(totalSeconds) }

    LaunchedEffect(isRunning) {
        if (isRunning) {
            while (remainingSeconds > 0) {
                delay(1000)
                remainingSeconds--
            }
        }
    }

    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Text(
            text = formatTime(remainingSeconds),
            style = MaterialTheme.typography.displayMedium
        )

        CircularProgressIndicator(
            progress = remainingSeconds.toFloat() / totalSeconds
        )

        Button(onClick = onToggle) {
            Text(if (isRunning) "Stop" else "Start")
        }
    }
}
```

#### 3. Time Extraction

```kotlin
fun extractTimeFromStep(stepText: String): Int {
    val regex = "(\\d+)\\s*minute".toRegex(RegexOption.IGNORE_CASE)
    val match = regex.find(stepText)
    return match?.groupValues?.get(1)?.toIntOrNull()?.times(60) ?: 180
}
```

#### 4. HorizontalPager Navigation

```kotlin
@Composable
fun CookAlongModeScreen(recipe: Recipe) {
    val pagerState = rememberPagerState()

    HorizontalPager(
        count = recipe.instructions.size,
        state = pagerState
    ) { page ->
        StepContent(
            instruction = recipe.instructions[page],
            stepNumber = page + 1,
            totalSteps = recipe.instructions.size
        )
    }

    Row {
        Button(
            onClick = { pagerState.animateScrollToPage(pagerState.currentPage - 1) },
            enabled = pagerState.currentPage > 0
        ) {
            Text("Previous")
        }

        Button(
            onClick = { pagerState.animateScrollToPage(pagerState.currentPage + 1) },
            enabled = pagerState.currentPage < recipe.instructions.size - 1
        ) {
            Text("Next")
        }
    }
}
```

### Navigation
- **Back** → `recipe_screen`
- **Complete** → (returns to recipe or meal screen)

---

## Screen Dependencies Summary

| Screen | ViewModel | Repository | Animations |
|--------|-----------|------------|------------|
| OnboardingScreen | - | - | 3 Lottie files |
| CameraScreen | SharedViewModel | - | - |
| ImagePreviewScreen | SharedViewModel | OpenAIRepository | - |
| IngredientLoadingScreen | - | - | 1 Lottie file |
| IngredientScreen | SharedViewModel | OpenAIRepository | - |
| MealLoadingScreen | - | - | 1 Lottie file |
| MealScreen | SharedViewModel | - | - |
| RecipeScreen | SharedViewModel | - | - |
| CookAlongModeScreen | SharedViewModel | - | 3 Lottie files |
