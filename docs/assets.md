# Assets Documentation

This document provides a complete inventory and documentation of all assets in the Meal-App.

## Table of Contents

- [Overview](#overview)
- [Directory Structure](#directory-structure)
- [Lottie Animations](#lottie-animations)
- [Images & Icons](#images--icons)
- [Ingredient Images](#ingredient-images)
- [Fonts](#fonts)
- [App Icons](#app-icons)
- [Asset Usage Guidelines](#asset-usage-guidelines)

---

## Overview

| Asset Type | Location | Count | Total Size |
|------------|----------|-------|------------|
| Lottie Animations | `res/raw/` | 6 | ~333 KB |
| Drawable Images | `res/drawable/` | 30+ | ~7.2 MB |
| Ingredient Icons | `res/drawable/ingredients/` | 23 | ~200 KB |
| Fonts | `res/font/` | 9 | ~830 KB |
| App Icons | `res/mipmap-*/` | Multiple | ~100 KB |

---

## Directory Structure

```
app/src/main/res/
├── drawable/
│   ├── ingredients/           # Ingredient icon images
│   │   ├── apple.png
│   │   ├── banana.png
│   │   └── ... (23 files)
│   ├── ic_*.png              # UI icons
│   ├── dish.png              # Generic dish image
│   ├── fridge_camera_screen.png
│   ├── stock_fridge*.jpg     # Sample images for testing
│   └── background_image.png
│
├── font/
│   └── Proxima Nova/         # Custom font family
│       ├── proximanova_regular.ttf
│       ├── proximanova_bold.otf
│       └── ... (9 files)
│
├── raw/                      # Lottie animation JSON files
│   ├── camera_animation.json
│   ├── cooking_animation.json
│   ├── generate_meals_animation.json
│   ├── chef_cooking_animation.json
│   ├── cutting_animation.json
│   └── stirring_animation.json
│
├── mipmap-mdpi/             # App launcher icons
├── mipmap-hdpi/
├── mipmap-xhdpi/
├── mipmap-xxhdpi/
└── mipmap-xxxhdpi/
```

---

## Lottie Animations

### camera_animation.json

| Property | Value |
|----------|-------|
| **File Size** | 40.5 KB |
| **Usage** | Onboarding page 1, IngredientLoadingScreen |
| **Description** | Animated camera capturing motion |
| **Duration** | ~3 seconds (loop) |

```kotlin
// Usage in Compose
@Composable
fun CameraAnimation() {
    val composition by rememberLottieComposition(
        LottieCompositionSpec.RawRes(R.raw.camera_animation)
    )
    LottieAnimation(
        composition = composition,
        iterations = LottieConstants.IterateForever
    )
}
```

---

### generate_meals_animation.json

| Property | Value |
|----------|-------|
| **File Size** | 61.3 KB |
| **Usage** | Onboarding page 2, MealLoadingScreen |
| **Description** | AI processing/thinking animation |
| **Duration** | ~4 seconds (loop) |

```kotlin
LottieAnimation(
    composition = rememberLottieComposition(
        LottieCompositionSpec.RawRes(R.raw.generate_meals_animation)
    ).value,
    iterations = LottieConstants.IterateForever
)
```

---

### cooking_animation.json

| Property | Value |
|----------|-------|
| **File Size** | 27.4 KB |
| **Usage** | Onboarding page 3, CookAlongModeScreen (default) |
| **Description** | Generic cooking motion |
| **Duration** | ~3 seconds (loop) |

---

### chef_cooking_animation.json

| Property | Value |
|----------|-------|
| **File Size** | 148.5 KB |
| **Usage** | Alternative cooking animation |
| **Description** | Detailed chef character cooking |
| **Duration** | ~5 seconds (loop) |

---

### cutting_animation.json

| Property | Value |
|----------|-------|
| **File Size** | 42.1 KB |
| **Usage** | CookAlongModeScreen (steps with cutting) |
| **Description** | Knife cutting vegetables motion |
| **Trigger Keywords** | "cut", "dice", "chop", "slice" |

```kotlin
// Context-aware animation selection
fun getAnimationForStep(stepText: String): Int {
    return when {
        stepText.contains("cut", ignoreCase = true) ||
        stepText.contains("dice", ignoreCase = true) ||
        stepText.contains("chop", ignoreCase = true) ||
        stepText.contains("slice", ignoreCase = true) -> R.raw.cutting_animation

        stepText.contains("stir", ignoreCase = true) ||
        stepText.contains("mix", ignoreCase = true) -> R.raw.stirring_animation

        else -> R.raw.cooking_animation
    }
}
```

---

### stirring_animation.json

| Property | Value |
|----------|-------|
| **File Size** | 13 KB |
| **Usage** | CookAlongModeScreen (steps with stirring) |
| **Description** | Pot/pan stirring motion |
| **Trigger Keywords** | "stir", "mix", "combine", "whisk" |

---

## Images & Icons

### UI Icons

| Icon | File | Size | Description |
|------|------|------|-------------|
| Camera | `ic_camera.png` | 408.6 KB | Camera capture icon |
| Camera (transparent) | `ic_camera_transparent.png` | ~50 KB | For overlays |
| AI | `ic_ai.png` | 237.2 KB | AI processing icon |
| Recipe | `ic_recipe.png` | 339.5 KB | Recipe/cookbook icon |
| Back Arrow | `ic_arrow_back.png` | ~5 KB | Navigation back |
| Right Arrow | `ic_arrow_right.png` | ~5 KB | Navigation forward |
| Clock | `ic_clock.png` | ~10 KB | Time indicator |
| Difficulty | `ic_difficulty.png` | ~10 KB | Difficulty level |
| Favorite | `ic_favorite.png` | ~8 KB | Heart/favorite icon |

### Usage Example

```kotlin
Image(
    painter = painterResource(R.drawable.ic_camera),
    contentDescription = "Camera",
    modifier = Modifier.size(48.dp)
)
```

---

### Content Images

| Image | File | Size | Description |
|-------|------|------|-------------|
| Generic Dish | `dish.png` | 57.4 KB | Placeholder recipe image |
| Fridge Icon | `fridge_camera_screen.png` | 565.5 KB | Camera screen placeholder |
| Profile Placeholder | `topbarimage_placeholder.png` | 1.3 MB | User avatar placeholder |
| Background | `background_image.png` | 1.3 MB | App background texture |

---

### Stock/Test Images

| Image | File | Size | Description |
|-------|------|------|-------------|
| Stock Fridge 1 | `stock_fridge.jpg` | 224.7 KB | Test fridge image |
| Stock Fridge 2 | `stock_fridge2.jpg` | 152.2 KB | Alternate test image |
| Stock Fridge 3 | `stock_fridge3.jpg` | 60.2 KB | Used in API calls |

**Note**: `stock_fridge3.jpg` is currently hardcoded in `OpenAIRepository.kt` for testing purposes. For production, use the actual captured image.

---

## Ingredient Images

Located in `res/drawable/ingredients/`

### Complete Ingredient Icon Set

| Ingredient | File | Size | Notes |
|------------|------|------|-------|
| Apple | `apple.png` | ~8 KB | Red apple icon |
| Banana | `banana.png` | ~7 KB | Yellow banana |
| Basil | `basil.png` | ~6 KB | Green herb leaves |
| Bell Pepper | `bell-pepper.png` | ~9 KB | Red/green pepper |
| Broccoli | `broccoli.png` | ~8 KB | Green florets |
| Butter | `butter.png` | ~7 KB | Yellow butter block |
| Cabbage | `cabbage.png` | ~8 KB | Green cabbage |
| Carrot | `carrot.png` | ~7 KB | Orange carrot |
| Cheese | `cheese.png` | ~8 KB | Yellow cheese wedge |
| Egg | `egg.png` | ~5 KB | White/brown egg |
| Flour | `flour.png` | ~6 KB | Flour bag/bowl |
| Garlic | `garlic.png` | ~6 KB | Garlic bulb |
| Ingredients | `ingredients.png` | 16.7 KB | Generic group icon |
| Meat | `meat.png` | ~9 KB | Red meat/steak |
| Milk | `milk.png` | ~6 KB | Milk carton/bottle |
| Nuts | `nuts.png` | ~8 KB | Mixed nuts |
| Olive Oil | `olive-oil.png` | ~7 KB | Oil bottle |
| Pasta | `pasta.png` | ~7 KB | Pasta shapes |
| Potato | `potato.png` | ~7 KB | Brown potato |
| Rice | `rice.png` | ~6 KB | Rice grains/bowl |
| Salt | `salt.png` | ~5 KB | Salt shaker |
| Sugar | `sugar.png` | ~6 KB | Sugar container |
| Tomato | `tomato.png` | ~7 KB | Red tomato |

### Ingredient Image Mapping

```kotlin
fun getIngredientDrawable(ingredientName: String): Int {
    val normalizedName = ingredientName.lowercase().trim()

    return when {
        normalizedName.contains("apple") -> R.drawable.ingredients.apple
        normalizedName.contains("banana") -> R.drawable.ingredients.banana
        normalizedName.contains("basil") -> R.drawable.ingredients.basil
        normalizedName.contains("pepper") ||
        normalizedName.contains("bell") -> R.drawable.ingredients.bell_pepper
        normalizedName.contains("broccoli") -> R.drawable.ingredients.broccoli
        normalizedName.contains("butter") -> R.drawable.ingredients.butter
        normalizedName.contains("cabbage") -> R.drawable.ingredients.cabbage
        normalizedName.contains("carrot") -> R.drawable.ingredients.carrot
        normalizedName.contains("cheese") -> R.drawable.ingredients.cheese
        normalizedName.contains("egg") -> R.drawable.ingredients.egg
        normalizedName.contains("flour") -> R.drawable.ingredients.flour
        normalizedName.contains("garlic") -> R.drawable.ingredients.garlic
        normalizedName.contains("meat") ||
        normalizedName.contains("beef") ||
        normalizedName.contains("chicken") ||
        normalizedName.contains("pork") -> R.drawable.ingredients.meat
        normalizedName.contains("milk") -> R.drawable.ingredients.milk
        normalizedName.contains("nut") ||
        normalizedName.contains("almond") ||
        normalizedName.contains("walnut") -> R.drawable.ingredients.nuts
        normalizedName.contains("oil") ||
        normalizedName.contains("olive") -> R.drawable.ingredients.olive_oil
        normalizedName.contains("pasta") ||
        normalizedName.contains("spaghetti") ||
        normalizedName.contains("noodle") -> R.drawable.ingredients.pasta
        normalizedName.contains("potato") -> R.drawable.ingredients.potato
        normalizedName.contains("rice") -> R.drawable.ingredients.rice
        normalizedName.contains("salt") -> R.drawable.ingredients.salt
        normalizedName.contains("sugar") -> R.drawable.ingredients.sugar
        normalizedName.contains("tomato") -> R.drawable.ingredients.tomato
        else -> R.drawable.ingredients.ingredients // Generic fallback
    }
}
```

---

## Fonts

### Proxima Nova Font Family

Located in `res/font/`

| Font | File | Size | Weight |
|------|------|------|--------|
| Regular | `proximanova_regular.ttf` | 184.6 KB | 400 |
| Bold | `proximanova_bold.otf` | 96.6 KB | 700 |
| Light | `proximanova_light.otf` | 62.5 KB | 300 |
| Black | `proximanova_black.otf` | 93.2 KB | 900 |
| Extra Bold | `proximanova_extrabold.otf` | 157 KB | 800 |
| Regular Italic | `proximanova_regularitalic.otf` | ~85 KB | 400 Italic |
| Bold Italic | `proximanova_bolditalic.otf` | ~90 KB | 700 Italic |

### Alternative Font

| Font | File | Size | Usage |
|------|------|------|-------|
| Architects Daughter | `architects_daughter.ttf` | 37.8 KB | Handwritten style |

### Font Usage in Compose

```kotlin
// Type.kt
val ProximaNovaFamily = FontFamily(
    Font(R.font.proximanova_light, FontWeight.Light),
    Font(R.font.proximanova_regular, FontWeight.Normal),
    Font(R.font.proximanova_bold, FontWeight.Bold),
    Font(R.font.proximanova_extrabold, FontWeight.ExtraBold),
    Font(R.font.proximanova_black, FontWeight.Black)
)

val PlayfulFontFamily = FontFamily(
    Font(R.font.proximanova_bold)
)

// Usage
Text(
    text = "Recipe Title",
    fontFamily = ProximaNovaFamily,
    fontWeight = FontWeight.Bold
)
```

---

## App Icons

### Launcher Icons

Located in `res/mipmap-*/`

| Density | Folder | Size (px) |
|---------|--------|-----------|
| mdpi | `mipmap-mdpi` | 48x48 |
| hdpi | `mipmap-hdpi` | 72x72 |
| xhdpi | `mipmap-xhdpi` | 96x96 |
| xxhdpi | `mipmap-xxhdpi` | 144x144 |
| xxxhdpi | `mipmap-xxxhdpi` | 192x192 |

### Adaptive Icon (Android 8+)

```
mipmap-anydpi-v26/
├── ic_launcher.xml
└── ic_launcher_round.xml
```

**ic_launcher.xml**:
```xml
<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@drawable/ic_launcher_background"/>
    <foreground android:drawable="@drawable/ic_launcher_foreground"/>
</adaptive-icon>
```

---

## Asset Usage Guidelines

### 1. Image Loading with Coil

```kotlin
// For network/URI images
AsyncImage(
    model = imageUri,
    contentDescription = "Fridge photo",
    modifier = Modifier.fillMaxSize(),
    contentScale = ContentScale.Crop
)

// For resource images
Image(
    painter = painterResource(R.drawable.dish),
    contentDescription = "Dish",
    modifier = Modifier.size(80.dp)
)
```

### 2. Lottie Animation Loading

```kotlin
@Composable
fun AnimatedLoader(animationRes: Int) {
    val composition by rememberLottieComposition(
        LottieCompositionSpec.RawRes(animationRes)
    )
    val progress by animateLottieCompositionAsState(
        composition = composition,
        iterations = LottieConstants.IterateForever
    )

    LottieAnimation(
        composition = composition,
        progress = { progress },
        modifier = Modifier.size(200.dp)
    )
}
```

### 3. Font Application

```kotlin
// Global theme typography
val Typography = Typography(
    headlineLarge = TextStyle(
        fontFamily = ProximaNovaFamily,
        fontWeight = FontWeight.Bold,
        fontSize = 32.sp
    ),
    bodyLarge = TextStyle(
        fontFamily = ProximaNovaFamily,
        fontWeight = FontWeight.Normal,
        fontSize = 16.sp
    )
)
```

### 4. Icon Tinting

```kotlin
Icon(
    painter = painterResource(R.drawable.ic_arrow_back),
    contentDescription = "Back",
    tint = Color.White,
    modifier = Modifier.size(24.dp)
)
```

---

## Asset Optimization Recommendations

### Current Issues

1. **Large Placeholder Images**: `topbarimage_placeholder.png` and `background_image.png` are 1.3 MB each
2. **Stock Images**: Test images included in production build

### Recommendations for Production

1. **Compress Images**: Use WebP format for ~30% size reduction
2. **Remove Test Assets**: Exclude `stock_fridge*.jpg` from release builds
3. **Use Vector Drawables**: Convert simple icons to XML vector format
4. **Lazy Loading**: Load large images on-demand
5. **Multiple Densities**: Provide proper density-specific images

### Converting to WebP

```bash
# Using cwebp (from libwebp)
cwebp -q 80 input.png -o output.webp
```

### Vector Drawable Example

```xml
<!-- res/drawable/ic_arrow_back.xml -->
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp"
    android:height="24dp"
    android:viewportWidth="24"
    android:viewportHeight="24">
    <path
        android:fillColor="#FFFFFF"
        android:pathData="M20,11H7.83l5.59,-5.59L12,4l-8,8 8,8 1.41,-1.41L7.83,13H20v-2z"/>
</vector>
```

---

## React Native Migration Notes

### Lottie Animations

React Native equivalent using `lottie-react-native`:

```javascript
import LottieView from 'lottie-react-native';

const CameraAnimation = () => (
  <LottieView
    source={require('./assets/animations/camera_animation.json')}
    autoPlay
    loop
    style={{ width: 200, height: 200 }}
  />
);
```

### Image Assets

Copy PNG/JPG files to React Native's `assets/` folder:

```
assets/
├── images/
│   ├── dish.png
│   ├── fridge.png
│   └── ingredients/
│       ├── apple.png
│       └── ...
└── animations/
    ├── camera_animation.json
    └── ...
```

### Fonts

Configure in `react-native.config.js`:

```javascript
module.exports = {
  assets: ['./assets/fonts/'],
};
```

Then run:
```bash
npx react-native-asset
```
