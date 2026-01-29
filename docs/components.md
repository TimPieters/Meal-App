# UI Components Documentation

This document details all reusable UI components (composables) in the Meal-App.

## Table of Contents

- [Overview](#overview)
- [Shared Composables](#shared-composables)
- [Screen-Specific Components](#screen-specific-components)
- [Utility Modifiers](#utility-modifiers)
- [Component Usage Examples](#component-usage-examples)

---

## Overview

All shared components are located in:
- **Primary**: `app/src/main/java/com/example/app/composables.kt`
- **Theme**: `app/src/main/java/com/example/app/ui/theme/`

---

## Shared Composables

### GradientBackground

A full-screen gradient background used throughout the app.

```kotlin
@Composable
fun GradientBackground(
    modifier: Modifier = Modifier,
    content: @Composable () -> Unit
) {
    Box(
        modifier = modifier
            .fillMaxSize()
            .background(
                Brush.verticalGradient(
                    colors = listOf(
                        Color(0xFF1A4D4D),  // Teal top
                        Color(0xFF0D2626)   // Dark teal bottom
                    )
                )
            )
    ) {
        content()
    }
}
```

**Usage**:
```kotlin
GradientBackground {
    // Screen content here
}
```

**Visual**:
```
┌─────────────────┐
│  Teal (#1A4D4D) │
│        ↓        │
│    Gradient     │
│        ↓        │
│Dark (#0D2626)   │
└─────────────────┘
```

---

### StandardizedButton

Primary action button with consistent styling across the app.

```kotlin
@Composable
fun StandardizedButton(
    text: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true
) {
    Button(
        onClick = onClick,
        enabled = enabled,
        modifier = modifier
            .fillMaxWidth()
            .height(56.dp)
            .padding(horizontal = 16.dp),
        shape = RoundedCornerShape(12.dp),
        colors = ButtonDefaults.buttonColors(
            containerColor = Color(0xFF4CAF50),
            contentColor = Color.White
        ),
        elevation = ButtonDefaults.buttonElevation(
            defaultElevation = 4.dp,
            pressedElevation = 8.dp
        )
    ) {
        Text(
            text = text,
            style = MaterialTheme.typography.titleMedium,
            fontWeight = FontWeight.Bold
        )
    }
}
```

**Properties**:
| Property | Type | Default | Description |
|----------|------|---------|-------------|
| text | String | Required | Button label |
| onClick | () -> Unit | Required | Click handler |
| modifier | Modifier | Modifier | Custom modifiers |
| enabled | Boolean | true | Enable/disable state |

**Visual**:
```
┌─────────────────────────────────────┐
│          BUTTON TEXT                │
└─────────────────────────────────────┘
  Green background, white text, rounded corners
```

---

### TopBar

Navigation header with back button and optional profile image.

```kotlin
@Composable
fun TopBar(
    navController: NavHostController,
    showBackButton: Boolean = true,
    showProfileImage: Boolean = true
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(16.dp),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ) {
        if (showBackButton) {
            IconButton(onClick = { navController.popBackStack() }) {
                Icon(
                    painter = painterResource(R.drawable.ic_arrow_back),
                    contentDescription = "Back",
                    tint = Color.White
                )
            }
        } else {
            Spacer(modifier = Modifier.size(48.dp))
        }

        if (showProfileImage) {
            Image(
                painter = painterResource(R.drawable.topbarimage_placeholder),
                contentDescription = "Profile",
                modifier = Modifier
                    .size(40.dp)
                    .clip(CircleShape)
            )
        }
    }
}
```

**Visual**:
```
┌─────────────────────────────────────┐
│  [←]                         [👤]   │
└─────────────────────────────────────┘
```

---

### SegmentedProgressBar

Custom progress indicator showing step completion.

```kotlin
@Composable
fun SegmentedProgressBar(
    currentStep: Int,
    totalSteps: Int,
    modifier: Modifier = Modifier
) {
    Canvas(
        modifier = modifier
            .fillMaxWidth()
            .height(8.dp)
    ) {
        val segmentWidth = size.width / totalSteps
        val gap = 4.dp.toPx()

        for (i in 0 until totalSteps) {
            val startX = i * segmentWidth + gap / 2
            val endX = (i + 1) * segmentWidth - gap / 2

            drawRoundRect(
                color = if (i < currentStep) Color(0xFF4CAF50) else Color.Gray.copy(alpha = 0.3f),
                topLeft = Offset(startX, 0f),
                size = Size(endX - startX, size.height),
                cornerRadius = CornerRadius(4.dp.toPx())
            )
        }
    }
}
```

**Visual**:
```
Step 2 of 4:
████████ ████████ ░░░░░░░░ ░░░░░░░░
   1        2        3        4
```

---

### FramedImage

Displays images with rounded corners, shadow, and optional border.

```kotlin
@Composable
fun FramedImage(
    imageUri: Uri?,
    modifier: Modifier = Modifier,
    contentDescription: String = "Image"
) {
    Card(
        modifier = modifier
            .fillMaxWidth()
            .aspectRatio(4f / 3f)
            .padding(16.dp),
        shape = RoundedCornerShape(16.dp),
        elevation = CardDefaults.cardElevation(8.dp)
    ) {
        if (imageUri != null) {
            AsyncImage(
                model = imageUri,
                contentDescription = contentDescription,
                modifier = Modifier.fillMaxSize(),
                contentScale = ContentScale.Crop
            )
        } else {
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .background(Color.Gray.copy(alpha = 0.2f)),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    painter = painterResource(R.drawable.ic_camera),
                    contentDescription = "No image",
                    modifier = Modifier.size(64.dp),
                    tint = Color.Gray
                )
            }
        }
    }
}
```

**Visual**:
```
┌─────────────────────────────────────┐
│  ╭─────────────────────────────╮    │
│  │                             │    │
│  │         Image Here          │    │
│  │                             │    │
│  ╰─────────────────────────────╯    │
│         ▀▀▀ shadow ▀▀▀              │
└─────────────────────────────────────┘
```

---

### ProcessRow

Visual representation of the 3-step process flow.

```kotlin
@Composable
fun ProcessRow(
    currentStep: Int = 0
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(vertical = 24.dp),
        horizontalArrangement = Arrangement.SpaceEvenly,
        verticalAlignment = Alignment.CenterVertically
    ) {
        ProcessStep(
            icon = R.drawable.ic_camera,
            label = "Camera",
            isActive = currentStep >= 0,
            isCompleted = currentStep > 0
        )

        ProcessConnector(isCompleted = currentStep > 0)

        ProcessStep(
            icon = R.drawable.ic_ai,
            label = "AI",
            isActive = currentStep >= 1,
            isCompleted = currentStep > 1
        )

        ProcessConnector(isCompleted = currentStep > 1)

        ProcessStep(
            icon = R.drawable.ic_recipe,
            label = "Recipe",
            isActive = currentStep >= 2,
            isCompleted = currentStep > 2
        )
    }
}
```

**Visual**:
```
    ┌───┐         ┌───┐         ┌───┐
    │📷│ ──────── │🤖│ ──────── │🍳│
    └───┘         └───┘         └───┘
   Camera          AI          Recipe
```

---

### ProcessStep

Individual step in the process visualization.

```kotlin
@Composable
fun ProcessStep(
    icon: Int,
    label: String,
    isActive: Boolean = false,
    isCompleted: Boolean = false
) {
    Column(
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Box(
            modifier = Modifier
                .size(56.dp)
                .clip(CircleShape)
                .background(
                    when {
                        isCompleted -> Color(0xFF4CAF50)
                        isActive -> Color(0xFF2196F3)
                        else -> Color.Gray.copy(alpha = 0.3f)
                    }
                ),
            contentAlignment = Alignment.Center
        ) {
            Image(
                painter = painterResource(icon),
                contentDescription = label,
                modifier = Modifier.size(32.dp),
                colorFilter = ColorFilter.tint(Color.White)
            )
        }

        Spacer(modifier = Modifier.height(8.dp))

        Text(
            text = label,
            style = MaterialTheme.typography.bodySmall,
            color = if (isActive) Color.White else Color.Gray
        )
    }
}
```

**States**:
- **Default**: Gray background, gray text
- **Active**: Blue background, white text
- **Completed**: Green background with checkmark

---

### CameraScreenBottomBar

Bottom action bar for the camera screen.

```kotlin
@Composable
fun CameraScreenBottomBar(
    onCaptureClick: () -> Unit
) {
    Surface(
        modifier = Modifier.fillMaxWidth(),
        color = Color(0xFF1A3D3D),
        shape = RoundedCornerShape(topStart = 24.dp, topEnd = 24.dp)
    ) {
        Column(
            modifier = Modifier.padding(24.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Text(
                text = "Ready to scan your fridge?",
                style = MaterialTheme.typography.bodyLarge,
                color = Color.White.copy(alpha = 0.8f)
            )

            Spacer(modifier = Modifier.height(16.dp))

            StandardizedButton(
                text = "Capture Image From Camera",
                onClick = onCaptureClick
            )
        }
    }
}
```

---

### ProgressBar

Linear progress indicator with percentage.

```kotlin
@Composable
fun ProgressBar(
    progress: Float,
    modifier: Modifier = Modifier
) {
    Column(modifier = modifier.fillMaxWidth()) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Text(
                text = "Progress",
                style = MaterialTheme.typography.bodySmall,
                color = Color.White.copy(alpha = 0.7f)
            )
            Text(
                text = "${(progress * 100).toInt()}%",
                style = MaterialTheme.typography.bodySmall,
                color = Color.White.copy(alpha = 0.7f)
            )
        }

        Spacer(modifier = Modifier.height(8.dp))

        LinearProgressIndicator(
            progress = progress,
            modifier = Modifier
                .fillMaxWidth()
                .height(8.dp)
                .clip(RoundedCornerShape(4.dp)),
            color = Color(0xFF4CAF50),
            trackColor = Color.White.copy(alpha = 0.2f)
        )
    }
}
```

---

## Screen-Specific Components

### OnboardingScreen Components

#### OnboardingPageContent

```kotlin
@Composable
fun OnboardingPageContent(page: OnboardingPage) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(24.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        LottieAnimation(
            composition = rememberLottieComposition(
                LottieCompositionSpec.RawRes(page.animationRes)
            ).value,
            modifier = Modifier.size(280.dp),
            iterations = LottieConstants.IterateForever
        )

        Spacer(modifier = Modifier.height(32.dp))

        Text(
            text = page.title,
            style = MaterialTheme.typography.headlineMedium,
            textAlign = TextAlign.Center,
            color = Color.White
        )

        Spacer(modifier = Modifier.height(16.dp))

        Text(
            text = page.description,
            style = MaterialTheme.typography.bodyLarge,
            textAlign = TextAlign.Center,
            color = Color.White.copy(alpha = 0.8f)
        )
    }
}
```

#### PageIndicator

```kotlin
@Composable
fun PageIndicator(
    pageCount: Int,
    currentPage: Int
) {
    Row(
        horizontalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        repeat(pageCount) { index ->
            Box(
                modifier = Modifier
                    .size(
                        width = if (index == currentPage) 24.dp else 8.dp,
                        height = 8.dp
                    )
                    .clip(RoundedCornerShape(4.dp))
                    .background(
                        if (index == currentPage) Color.White
                        else Color.White.copy(alpha = 0.3f)
                    )
                    .animateContentSize()
            )
        }
    }
}
```

---

### IngredientScreen Components

#### IngredientCard

```kotlin
@Composable
fun IngredientCard(
    ingredient: String,
    onEdit: () -> Unit,
    onDelete: () -> Unit
) {
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp, vertical = 4.dp),
        shape = RoundedCornerShape(12.dp),
        colors = CardDefaults.cardColors(
            containerColor = Color.White.copy(alpha = 0.1f)
        )
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(16.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = ingredient,
                style = MaterialTheme.typography.bodyLarge,
                color = Color.White
            )

            Row {
                IconButton(onClick = onEdit) {
                    Icon(
                        Icons.Default.Edit,
                        contentDescription = "Edit",
                        tint = Color.White.copy(alpha = 0.7f)
                    )
                }
                IconButton(onClick = onDelete) {
                    Icon(
                        Icons.Default.Delete,
                        contentDescription = "Delete",
                        tint = Color(0xFFFF5252)
                    )
                }
            }
        }
    }
}
```

#### AddIngredientInput

```kotlin
@Composable
fun AddIngredientInput(
    onAdd: (String) -> Unit
) {
    var text by remember { mutableStateOf("") }

    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(16.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        OutlinedTextField(
            value = text,
            onValueChange = { text = it },
            modifier = Modifier.weight(1f),
            placeholder = { Text("Add ingredient...") },
            colors = OutlinedTextFieldDefaults.colors(
                focusedBorderColor = Color.White,
                unfocusedBorderColor = Color.White.copy(alpha = 0.5f),
                focusedTextColor = Color.White,
                unfocusedTextColor = Color.White
            ),
            singleLine = true
        )

        Spacer(modifier = Modifier.width(8.dp))

        IconButton(
            onClick = {
                if (text.isNotBlank()) {
                    onAdd(text.trim())
                    text = ""
                }
            }
        ) {
            Icon(
                Icons.Default.Add,
                contentDescription = "Add",
                tint = Color(0xFF4CAF50)
            )
        }
    }
}
```

---

### MealScreen Components

#### MealCard

```kotlin
@Composable
fun MealCard(
    recipe: Recipe,
    onClick: () -> Unit
) {
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp, vertical = 8.dp)
            .clickable(onClick = onClick),
        shape = RoundedCornerShape(16.dp),
        elevation = CardDefaults.cardElevation(4.dp),
        colors = CardDefaults.cardColors(
            containerColor = Color.White
        )
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(16.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            // Recipe image
            Image(
                painter = painterResource(R.drawable.dish),
                contentDescription = recipe.name,
                modifier = Modifier
                    .size(80.dp)
                    .clip(RoundedCornerShape(12.dp)),
                contentScale = ContentScale.Crop
            )

            Spacer(modifier = Modifier.width(16.dp))

            // Recipe info
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = recipe.name,
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.Bold
                )

                Spacer(modifier = Modifier.height(4.dp))

                Row(
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    InfoChip(icon = "⏱", text = recipe.estimated_total_time)
                    InfoChip(icon = "⚡", text = recipe.difficulty)
                    InfoChip(icon = "👤", text = "${recipe.serving_size}")
                }

                Spacer(modifier = Modifier.height(4.dp))

                Text(
                    text = recipe.nutritional_info,
                    style = MaterialTheme.typography.bodySmall,
                    color = Color.Gray
                )
            }

            // Arrow
            Icon(
                painter = painterResource(R.drawable.ic_arrow_right),
                contentDescription = "View",
                tint = Color.Gray
            )
        }
    }
}
```

---

### RecipeScreen Components

#### ParallaxHeader

```kotlin
@Composable
fun ParallaxHeader(
    scrollState: ScrollState,
    imageRes: Int
) {
    val parallaxOffset = scrollState.value * 0.5f

    Box(
        modifier = Modifier
            .fillMaxWidth()
            .height(300.dp)
            .graphicsLayer {
                translationY = parallaxOffset
            }
    ) {
        Image(
            painter = painterResource(imageRes),
            contentDescription = "Recipe image",
            modifier = Modifier.fillMaxSize(),
            contentScale = ContentScale.Crop
        )

        // Gradient overlay
        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(
                    Brush.verticalGradient(
                        colors = listOf(
                            Color.Transparent,
                            Color.Black.copy(alpha = 0.7f)
                        )
                    )
                )
        )
    }
}
```

#### IngredientGridItem

```kotlin
@Composable
fun IngredientGridItem(ingredient: Ingredient) {
    Column(
        modifier = Modifier
            .padding(8.dp)
            .fillMaxWidth(),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Card(
            modifier = Modifier.size(80.dp),
            shape = RoundedCornerShape(12.dp),
            colors = CardDefaults.cardColors(
                containerColor = Color(0xFFF5F5F5)
            )
        ) {
            Box(
                modifier = Modifier.fillMaxSize(),
                contentAlignment = Alignment.Center
            ) {
                Image(
                    painter = painterResource(
                        getIngredientDrawable(ingredient.name)
                    ),
                    contentDescription = ingredient.name,
                    modifier = Modifier.size(48.dp)
                )
            }
        }

        Spacer(modifier = Modifier.height(4.dp))

        Text(
            text = ingredient.name,
            style = MaterialTheme.typography.bodySmall,
            textAlign = TextAlign.Center,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )

        Text(
            text = ingredient.quantity,
            style = MaterialTheme.typography.labelSmall,
            color = Color.Gray,
            textAlign = TextAlign.Center
        )
    }
}
```

---

### CookAlongModeScreen Components

#### StepCard

```kotlin
@Composable
fun StepCard(
    instruction: Instruction,
    stepNumber: Int,
    totalSteps: Int
) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(24.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        // Step counter
        Text(
            text = "Step $stepNumber of $totalSteps",
            style = MaterialTheme.typography.titleMedium,
            color = Color.White.copy(alpha = 0.7f)
        )

        Spacer(modifier = Modifier.height(24.dp))

        // Animation
        val animationRes = getAnimationForStep(instruction.step)
        LottieAnimation(
            composition = rememberLottieComposition(
                LottieCompositionSpec.RawRes(animationRes)
            ).value,
            modifier = Modifier.size(200.dp),
            iterations = LottieConstants.IterateForever
        )

        Spacer(modifier = Modifier.height(24.dp))

        // Instruction text
        Text(
            text = instruction.step,
            style = MaterialTheme.typography.bodyLarge,
            textAlign = TextAlign.Center,
            color = Color.White
        )

        Spacer(modifier = Modifier.height(16.dp))

        // Time estimate
        Text(
            text = "⏱ ${instruction.approximate_time}",
            style = MaterialTheme.typography.bodyMedium,
            color = Color.White.copy(alpha = 0.7f)
        )
    }
}
```

#### CountdownTimer

```kotlin
@Composable
fun CountdownTimer(
    initialSeconds: Int
) {
    var seconds by remember { mutableStateOf(initialSeconds) }
    var isRunning by remember { mutableStateOf(false) }

    LaunchedEffect(isRunning) {
        while (isRunning && seconds > 0) {
            delay(1000)
            seconds--
        }
        if (seconds == 0) {
            isRunning = false
        }
    }

    Column(
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        // Circular progress
        Box(contentAlignment = Alignment.Center) {
            CircularProgressIndicator(
                progress = seconds.toFloat() / initialSeconds,
                modifier = Modifier.size(120.dp),
                strokeWidth = 8.dp,
                color = Color(0xFF4CAF50),
                trackColor = Color.White.copy(alpha = 0.2f)
            )

            Text(
                text = formatTime(seconds),
                style = MaterialTheme.typography.headlineLarge,
                color = Color.White
            )
        }

        Spacer(modifier = Modifier.height(16.dp))

        // Control button
        Button(
            onClick = {
                if (isRunning) {
                    isRunning = false
                } else {
                    if (seconds == 0) seconds = initialSeconds
                    isRunning = true
                }
            }
        ) {
            Text(if (isRunning) "Stop" else "Start")
        }
    }
}

private fun formatTime(seconds: Int): String {
    val mins = seconds / 60
    val secs = seconds % 60
    return "%d:%02d".format(mins, secs)
}
```

---

## Utility Modifiers

### fadingEdge

Creates a gradient fade effect for scrollable content.

```kotlin
fun Modifier.fadingEdge(
    brush: Brush
) = this
    .graphicsLayer(compositingStrategy = CompositingStrategy.Offscreen)
    .drawWithContent {
        drawContent()
        drawRect(brush = brush, blendMode = BlendMode.DstIn)
    }

// Usage
val topFade = Brush.verticalGradient(
    0f to Color.Transparent,
    0.1f to Color.Black
)

LazyColumn(
    modifier = Modifier.fadingEdge(topFade)
) {
    // content
}
```

---

## Component Usage Examples

### Complete Screen Example

```kotlin
@Composable
fun ExampleScreen(
    navController: NavHostController,
    viewModel: SharedViewModel
) {
    GradientBackground {
        Column(
            modifier = Modifier.fillMaxSize()
        ) {
            // Header
            TopBar(
                navController = navController,
                showBackButton = true,
                showProfileImage = true
            )

            // Progress
            SegmentedProgressBar(
                currentStep = 2,
                totalSteps = 3,
                modifier = Modifier.padding(horizontal = 16.dp)
            )

            Spacer(modifier = Modifier.height(24.dp))

            // Content
            LazyColumn(
                modifier = Modifier.weight(1f)
            ) {
                items(viewModel.items) { item ->
                    ItemCard(item = item)
                }
            }

            // Bottom action
            StandardizedButton(
                text = "Continue",
                onClick = { /* navigate */ },
                modifier = Modifier.padding(16.dp)
            )
        }
    }
}
```

---

## Component Design Principles

1. **Consistency**: All components use the same color palette and spacing
2. **Accessibility**: Proper content descriptions for icons and images
3. **Reusability**: Components are parameterized for flexibility
4. **Performance**: Lazy loading for lists, efficient recomposition
5. **Theming**: Components respect Material Design 3 guidelines
