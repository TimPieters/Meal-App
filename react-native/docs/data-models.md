# Data Models Documentation

This document provides comprehensive documentation for all data models and types used in Meal-App.

## Table of Contents

- [Overview](#overview)
- [Core Domain Models](#core-domain-models)
- [API Request Models](#api-request-models)
- [API Response Models](#api-response-models)
- [UI State Models](#ui-state-models)
- [Serialization](#serialization)
- [Type Mappings for React Native](#type-mappings-for-react-native)

---

## Overview

Meal-App uses Kotlin data classes for all models, leveraging Gson for JSON serialization with the OpenAI API.

### Model Categories

| Category | Purpose | Location |
|----------|---------|----------|
| Domain Models | Core business entities | `SharedViewModel.kt` |
| API Request Models | OpenAI API requests | `Server/models/` |
| API Response Models | OpenAI API responses | `Server/models/` |
| UI State Models | Screen-specific state | Various screens |

---

## Core Domain Models

### Recipe

The primary model representing a complete recipe.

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

#### Properties

| Property | Type | Description | Example |
|----------|------|-------------|---------|
| `name` | String | Recipe title | "Mediterranean Omelette" |
| `description` | String | 2-3 sentence description | "A fluffy omelette packed with..." |
| `ingredients` | List<Ingredient> | Required ingredients | See Ingredient model |
| `instructions` | List<Instruction> | Step-by-step guide | See Instruction model |
| `estimated_total_time` | String | Total cooking time | "30 minutes" |
| `difficulty` | String | Difficulty level | "Easy", "Medium", "Hard" |
| `serving_size` | Int | Number of servings | 4 |
| `nutritional_info` | String | Brief nutrition info | "High protein, Low carb" |

#### JSON Example

```json
{
  "name": "Mediterranean Vegetable Omelette",
  "description": "A fluffy omelette packed with fresh vegetables and melted cheese. Perfect for a quick and nutritious breakfast or brunch.",
  "ingredients": [
    {"name": "Eggs", "quantity": "3 large"},
    {"name": "Bell pepper", "quantity": "1/2, diced"},
    {"name": "Tomatoes", "quantity": "1 medium, chopped"},
    {"name": "Cheese", "quantity": "1/4 cup, shredded"}
  ],
  "instructions": [
    {
      "step": "Crack eggs into a bowl and whisk until well combined.",
      "approximate_time": "2 minutes"
    },
    {
      "step": "Heat butter in a non-stick pan over medium heat.",
      "approximate_time": "1 minute"
    }
  ],
  "estimated_total_time": "15 minutes",
  "difficulty": "Easy",
  "serving_size": 1,
  "nutritional_info": "High protein, low carb, good source of vitamins A and C"
}
```

---

### Ingredient

Represents a single ingredient with quantity.

```kotlin
data class Ingredient(
    val name: String,
    val quantity: String
)
```

#### Properties

| Property | Type | Description | Example |
|----------|------|-------------|---------|
| `name` | String | Ingredient name | "Eggs" |
| `quantity` | String | Amount with unit | "3 large", "1/2 cup" |

#### JSON Example

```json
{
  "name": "Olive oil",
  "quantity": "2 tablespoons"
}
```

---

### Instruction

Represents a single cooking step with time estimate.

```kotlin
data class Instruction(
    val step: String,
    val approximate_time: String
)
```

#### Properties

| Property | Type | Description | Example |
|----------|------|-------------|---------|
| `step` | String | Detailed instruction | "Heat oil in a large pan..." |
| `approximate_time` | String | Time for this step | "5 minutes" |

#### JSON Example

```json
{
  "step": "Sauté the onions until translucent and slightly caramelized.",
  "approximate_time": "5 minutes"
}
```

---

## API Request Models

### OpenAIChatRequest

Main request structure for OpenAI Chat Completions API.

```kotlin
data class OpenAIChatRequest(
    val model: String,
    val messages: List<Message>,
    val max_tokens: Int? = null,
    val temperature: Double? = null
)
```

#### Properties

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `model` | String | Yes | Model ID ("gpt-4o", "gpt-4o-mini") |
| `messages` | List<Message> | Yes | Conversation history |
| `max_tokens` | Int? | No | Maximum response length |
| `temperature` | Double? | No | Creativity (0.0-2.0) |

---

### Message

Represents a single message in the conversation.

```kotlin
data class Message(
    val role: String,
    val content: Any  // String or List<Content>
)
```

#### Properties

| Property | Type | Description |
|----------|------|-------------|
| `role` | String | "system", "user", or "assistant" |
| `content` | Any | Text string or list of content blocks |

#### Role Types

| Role | Purpose |
|------|---------|
| `system` | Sets AI behavior and context |
| `user` | User's input/question |
| `assistant` | AI's previous responses |

---

### Content (Sealed Class)

For multimodal requests (text + images).

```kotlin
sealed class Content {
    data class TextContent(
        val type: String = "text",
        val text: String
    ) : Content()

    data class ImageContent(
        val type: String = "image_url",
        val image_url: ImageUrl
    ) : Content()
}

data class ImageUrl(
    val url: String,
    val detail: String = "auto"
)
```

#### Image Detail Levels

| Level | Description | Token Usage |
|-------|-------------|-------------|
| `low` | 512x512 max, fast | Lower |
| `high` | Full resolution | Higher |
| `auto` | API decides | Variable |

#### Example Usage

```kotlin
val messages = listOf(
    Message(
        role = "user",
        content = listOf(
            Content.TextContent(text = "What ingredients do you see?"),
            Content.ImageContent(
                image_url = ImageUrl(
                    url = "data:image/jpeg;base64,/9j/4AAQ...",
                    detail = "high"
                )
            )
        )
    )
)
```

---

## API Response Models

### OpenAIResponse

Complete response from OpenAI API.

```kotlin
data class OpenAIResponse(
    val id: String,
    val `object`: String,
    val created: Long,
    val model: String,
    val choices: List<Choice>,
    val usage: Usage?
)
```

#### Properties

| Property | Type | Description |
|----------|------|-------------|
| `id` | String | Unique response ID |
| `object` | String | Object type ("chat.completion") |
| `created` | Long | Unix timestamp |
| `model` | String | Model used |
| `choices` | List<Choice> | Response options |
| `usage` | Usage? | Token usage stats |

---

### Choice

A single response option.

```kotlin
data class Choice(
    val index: Int,
    val message: ReplyMessage,
    val finish_reason: String
)
```

#### Finish Reasons

| Reason | Description |
|--------|-------------|
| `stop` | Natural completion |
| `length` | Hit max_tokens limit |
| `content_filter` | Content filtered |

---

### ReplyMessage

The actual response content.

```kotlin
data class ReplyMessage(
    val role: String,
    val content: String
)
```

---

### Usage

Token usage statistics.

```kotlin
data class Usage(
    val prompt_tokens: Int,
    val completion_tokens: Int,
    val total_tokens: Int
)
```

#### Example

```json
{
  "prompt_tokens": 1250,
  "completion_tokens": 847,
  "total_tokens": 2097
}
```

---

## UI State Models

### OnboardingPage

Data for onboarding carousel pages.

```kotlin
data class OnboardingPage(
    val title: String,
    val description: String,
    val animationRes: Int
)
```

#### Usage

```kotlin
val onboardingPages = listOf(
    OnboardingPage(
        title = "Take a picture of your Fridge",
        description = "Open your fridge and snap a picture...",
        animationRes = R.raw.camera_animation
    ),
    OnboardingPage(
        title = "Let AI generate Meals",
        description = "Using advanced AI, we'll analyze...",
        animationRes = R.raw.generate_meals_animation
    ),
    OnboardingPage(
        title = "Start Cooking!",
        description = "Pick a recipe and follow step-by-step...",
        animationRes = R.raw.cooking_animation
    )
)
```

---

### LoadingMessage

For animated loading screens.

```kotlin
data class LoadingMessage(
    val text: String,
    val duration: Long = 2000L
)
```

#### Example

```kotlin
val ingredientLoadingMessages = listOf(
    LoadingMessage("Looking at picture..."),
    LoadingMessage("Scanning fridge..."),
    LoadingMessage("Detecting ingredients..."),
    LoadingMessage("Preparing ingredient list..."),
    LoadingMessage("Done!", duration = 1000L)
)
```

---

### NavigationRoute (Sealed Class)

Type-safe navigation routes.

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

---

## Serialization

### Gson Configuration

```kotlin
val gson = GsonBuilder()
    .setLenient()
    .create()
```

### Parsing Recipes

```kotlin
fun parseRecipes(jsonString: String): List<Recipe> {
    return try {
        val gson = Gson()
        val type = object : TypeToken<List<Recipe>>() {}.type
        gson.fromJson(jsonString, type)
    } catch (e: JsonSyntaxException) {
        Log.e("Parsing", "Invalid JSON: ${e.message}")
        emptyList()
    } catch (e: Exception) {
        Log.e("Parsing", "Parsing error: ${e.message}")
        emptyList()
    }
}
```

### Custom Type Adapter (if needed)

```kotlin
class ContentAdapter : JsonSerializer<Content>, JsonDeserializer<Content> {
    override fun serialize(
        src: Content,
        typeOfSrc: Type,
        context: JsonSerializationContext
    ): JsonElement {
        return when (src) {
            is Content.TextContent -> context.serialize(src)
            is Content.ImageContent -> context.serialize(src)
        }
    }

    override fun deserialize(
        json: JsonElement,
        typeOfT: Type,
        context: JsonDeserializationContext
    ): Content {
        val obj = json.asJsonObject
        return when (obj.get("type").asString) {
            "text" -> context.deserialize(json, Content.TextContent::class.java)
            "image_url" -> context.deserialize(json, Content.ImageContent::class.java)
            else -> throw JsonParseException("Unknown content type")
        }
    }
}
```

---

## Type Mappings for React Native

### TypeScript Interfaces

```typescript
// Core Domain Models
interface Recipe {
  name: string;
  description: string;
  ingredients: Ingredient[];
  instructions: Instruction[];
  estimated_total_time: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  serving_size: number;
  nutritional_info: string;
}

interface Ingredient {
  name: string;
  quantity: string;
}

interface Instruction {
  step: string;
  approximate_time: string;
}

// API Request Models
interface OpenAIChatRequest {
  model: string;
  messages: Message[];
  max_tokens?: number;
  temperature?: number;
}

interface Message {
  role: 'system' | 'user' | 'assistant';
  content: string | ContentBlock[];
}

type ContentBlock = TextContent | ImageContent;

interface TextContent {
  type: 'text';
  text: string;
}

interface ImageContent {
  type: 'image_url';
  image_url: {
    url: string;
    detail?: 'low' | 'high' | 'auto';
  };
}

// API Response Models
interface OpenAIResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: Choice[];
  usage?: Usage;
}

interface Choice {
  index: number;
  message: ReplyMessage;
  finish_reason: 'stop' | 'length' | 'content_filter';
}

interface ReplyMessage {
  role: string;
  content: string;
}

interface Usage {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
}

// UI State Models
interface OnboardingPage {
  title: string;
  description: string;
  animationSource: any; // Lottie animation source
}

type NavigationRoute =
  | 'Onboarding'
  | 'Camera'
  | 'ImagePreview'
  | 'Ingredient'
  | 'Meal'
  | { Recipe: { mealId: number } }
  | 'CookAlong';
```

### JavaScript/Flow Types

```javascript
// @flow
type Recipe = {
  name: string,
  description: string,
  ingredients: Array<Ingredient>,
  instructions: Array<Instruction>,
  estimated_total_time: string,
  difficulty: 'Easy' | 'Medium' | 'Hard',
  serving_size: number,
  nutritional_info: string,
};

type Ingredient = {
  name: string,
  quantity: string,
};

type Instruction = {
  step: string,
  approximate_time: string,
};
```

---

## Model Validation

### Recipe Validation

```kotlin
fun Recipe.isValid(): Boolean {
    return name.isNotBlank() &&
           description.isNotBlank() &&
           ingredients.isNotEmpty() &&
           instructions.isNotEmpty() &&
           serving_size > 0
}

fun Recipe.hasAllRequiredFields(): Boolean {
    return this::class.java.declaredFields.all { field ->
        field.isAccessible = true
        field.get(this) != null
    }
}
```

### TypeScript Validation

```typescript
function isValidRecipe(recipe: unknown): recipe is Recipe {
  if (typeof recipe !== 'object' || recipe === null) return false;

  const r = recipe as Record<string, unknown>;

  return (
    typeof r.name === 'string' &&
    r.name.length > 0 &&
    typeof r.description === 'string' &&
    Array.isArray(r.ingredients) &&
    r.ingredients.length > 0 &&
    Array.isArray(r.instructions) &&
    r.instructions.length > 0 &&
    typeof r.serving_size === 'number' &&
    r.serving_size > 0
  );
}
```

---

## Model Extensions

### Kotlin Extensions

```kotlin
// Recipe extensions
val Recipe.totalCookingTime: Int
    get() = instructions.sumOf { extractMinutes(it.approximate_time) }

val Recipe.ingredientCount: Int
    get() = ingredients.size

val Recipe.stepCount: Int
    get() = instructions.size

fun Recipe.getIngredientNames(): List<String> =
    ingredients.map { it.name }

// Instruction extensions
fun Instruction.extractTimeInSeconds(): Int {
    val regex = "(\\d+)\\s*(minute|min|second|sec)".toRegex(RegexOption.IGNORE_CASE)
    val match = regex.find(approximate_time)
    val value = match?.groupValues?.get(1)?.toIntOrNull() ?: 0
    val unit = match?.groupValues?.get(2)?.lowercase() ?: "minute"

    return when {
        unit.startsWith("sec") -> value
        else -> value * 60
    }
}

// Ingredient extensions
fun Ingredient.toDisplayString(): String =
    "$quantity $name"
```

### TypeScript Extensions

```typescript
// Recipe utilities
const getRecipeTotalTime = (recipe: Recipe): number => {
  return recipe.instructions.reduce((total, instruction) => {
    return total + extractMinutes(instruction.approximate_time);
  }, 0);
};

const extractMinutes = (timeString: string): number => {
  const match = timeString.match(/(\d+)\s*(minute|min)/i);
  return match ? parseInt(match[1], 10) : 0;
};

const getIngredientNames = (recipe: Recipe): string[] => {
  return recipe.ingredients.map(i => i.name);
};
```

---

## Sample Data

### Mock Recipe for Testing

```kotlin
val mockRecipe = Recipe(
    name = "Classic Cheese Omelette",
    description = "A simple yet delicious omelette made with fresh eggs and melted cheese. Perfect for a quick breakfast.",
    ingredients = listOf(
        Ingredient("Eggs", "3 large"),
        Ingredient("Cheese", "1/4 cup, shredded"),
        Ingredient("Butter", "1 tablespoon"),
        Ingredient("Salt", "to taste"),
        Ingredient("Pepper", "to taste")
    ),
    instructions = listOf(
        Instruction(
            step = "Crack eggs into a bowl and whisk until smooth.",
            approximate_time = "1 minute"
        ),
        Instruction(
            step = "Heat butter in a non-stick pan over medium heat.",
            approximate_time = "1 minute"
        ),
        Instruction(
            step = "Pour eggs into pan and let set for 30 seconds.",
            approximate_time = "1 minute"
        ),
        Instruction(
            step = "Add cheese to one half and fold omelette.",
            approximate_time = "1 minute"
        ),
        Instruction(
            step = "Cook for another minute until cheese melts.",
            approximate_time = "1 minute"
        )
    ),
    estimated_total_time = "5 minutes",
    difficulty = "Easy",
    serving_size = 1,
    nutritional_info = "High protein, Low carb"
)
```

### Mock JSON

```json
{
  "name": "Classic Cheese Omelette",
  "description": "A simple yet delicious omelette made with fresh eggs and melted cheese. Perfect for a quick breakfast.",
  "ingredients": [
    {"name": "Eggs", "quantity": "3 large"},
    {"name": "Cheese", "quantity": "1/4 cup, shredded"},
    {"name": "Butter", "quantity": "1 tablespoon"},
    {"name": "Salt", "quantity": "to taste"},
    {"name": "Pepper", "quantity": "to taste"}
  ],
  "instructions": [
    {"step": "Crack eggs into a bowl and whisk until smooth.", "approximate_time": "1 minute"},
    {"step": "Heat butter in a non-stick pan over medium heat.", "approximate_time": "1 minute"},
    {"step": "Pour eggs into pan and let set for 30 seconds.", "approximate_time": "1 minute"},
    {"step": "Add cheese to one half and fold omelette.", "approximate_time": "1 minute"},
    {"step": "Cook for another minute until cheese melts.", "approximate_time": "1 minute"}
  ],
  "estimated_total_time": "5 minutes",
  "difficulty": "Easy",
  "serving_size": 1,
  "nutritional_info": "High protein, Low carb"
}
```
