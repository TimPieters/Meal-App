# API Integration Documentation

This document provides comprehensive documentation for the OpenAI API integration in Meal-App.

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [API Configuration](#api-configuration)
- [Endpoints](#endpoints)
- [Request/Response Models](#requestresponse-models)
- [Image Analysis (Ingredient Detection)](#image-analysis-ingredient-detection)
- [Recipe Generation](#recipe-generation)
- [Error Handling](#error-handling)
- [Token Usage & Cost](#token-usage--cost)

---

## Overview

Meal-App integrates with OpenAI's API to provide two core AI features:

| Feature | Model | Purpose |
|---------|-------|---------|
| Ingredient Detection | `gpt-4o` | Analyze fridge images and extract ingredients |
| Recipe Generation | `gpt-4o-mini` | Generate detailed recipes from ingredient list |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        UI Layer                                  │
│   ┌──────────────────┐        ┌──────────────────┐              │
│   │ ImagePreviewScreen│        │ IngredientScreen │              │
│   └────────┬─────────┘        └────────┬─────────┘              │
│            │                           │                         │
└────────────┼───────────────────────────┼─────────────────────────┘
             │                           │
             ▼                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                     Repository Layer                             │
│                   ┌─────────────────────┐                       │
│                   │  OpenAIRepository   │                       │
│                   │  - sendImageToOpenAI │                      │
│                   │  - generateRecipes   │                      │
│                   └──────────┬──────────┘                       │
└──────────────────────────────┼──────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                     Network Layer                                │
│   ┌──────────────────┐        ┌──────────────────┐              │
│   │ RetrofitInstance │        │ OpenAIApiService │              │
│   │ (HTTP Client)    │────────│ (API Interface)  │              │
│   └──────────────────┘        └──────────────────┘              │
└─────────────────────────────────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                     OpenAI API                                   │
│                https://api.openai.com/v1/                        │
└─────────────────────────────────────────────────────────────────┘
```

---

## API Configuration

### RetrofitInstance.kt

**Location**: `app/src/main/java/com/example/app/Server/RetrofitInstance.kt`

```kotlin
object RetrofitInstance {
    private const val BASE_URL = "https://api.openai.com/"

    private val okHttpClient = OkHttpClient.Builder()
        .connectTimeout(60, TimeUnit.SECONDS)
        .readTimeout(60, TimeUnit.SECONDS)
        .writeTimeout(60, TimeUnit.SECONDS)
        .build()

    private val retrofit: Retrofit by lazy {
        Retrofit.Builder()
            .baseUrl(BASE_URL)
            .client(okHttpClient)
            .addConverterFactory(GsonConverterFactory.create())
            .build()
    }

    val api: OpenAIApiService by lazy {
        retrofit.create(OpenAIApiService::class.java)
    }
}
```

### Configuration Parameters

| Parameter | Value | Description |
|-----------|-------|-------------|
| Base URL | `https://api.openai.com/` | OpenAI API base endpoint |
| Connect Timeout | 60 seconds | Time to establish connection |
| Read Timeout | 60 seconds | Time to wait for response |
| Write Timeout | 60 seconds | Time to send request |
| Converter | Gson | JSON serialization |

---

## Endpoints

### OpenAIApiService.kt

**Location**: `app/src/main/java/com/example/app/Server/OpenAIApiService.kt`

```kotlin
interface OpenAIApiService {
    @POST("v1/chat/completions")
    suspend fun getChatCompletion(
        @Header("Authorization") authorization: String,
        @Header("Content-Type") contentType: String = "application/json",
        @Body request: OpenAIChatRequest
    ): Response<OpenAIResponse>
}
```

### Endpoint Details

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/v1/chat/completions` | POST | All chat and vision requests |

### Required Headers

| Header | Value | Description |
|--------|-------|-------------|
| `Authorization` | `Bearer sk-...` | API key authentication |
| `Content-Type` | `application/json` | Request format |

---

## Request/Response Models

### OpenAIChatRequest.kt

```kotlin
data class OpenAIChatRequest(
    val model: String,
    val messages: List<Message>,
    val max_tokens: Int? = null
)

data class Message(
    val role: String,  // "system", "user", "assistant"
    val content: Any   // String or List<Content>
)

// For vision requests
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
    val url: String,  // "data:image/jpeg;base64,{base64_string}"
    val detail: String = "auto"  // "low", "high", "auto"
)
```

### OpenAIResponse.kt

```kotlin
data class OpenAIResponse(
    val id: String,
    val `object`: String,
    val created: Long,
    val model: String,
    val choices: List<Choice>,
    val usage: Usage?
)

data class Choice(
    val index: Int,
    val message: ReplyMessage,
    val finish_reason: String
)

data class ReplyMessage(
    val role: String,
    val content: String
)

data class Usage(
    val prompt_tokens: Int,
    val completion_tokens: Int,
    val total_tokens: Int
)
```

---

## Image Analysis (Ingredient Detection)

### Function: sendImageToOpenAI()

**Location**: `app/src/main/java/com/example/app/Server/OpenAIRepository.kt`

### Purpose
Analyzes a fridge image and extracts a list of cooking ingredients.

### System Prompt

```
You are a helpful assistant that analyzes images of refrigerators and identifies
cooking ingredients. Look at the image and list all the cooking ingredients you
can identify.

Rules:
- Only list actual cooking ingredients (not containers, appliances, or non-food items)
- Capitalize the first letter of each ingredient
- Do not include brand names
- List each ingredient only once
- Return as a comma-separated list
- Be specific but not overly detailed (e.g., "Tomatoes" not "Roma tomatoes from Italy")
```

### Request Structure

```kotlin
suspend fun sendImageToOpenAI(base64Image: String): String {
    val request = OpenAIChatRequest(
        model = "gpt-4o",
        messages = listOf(
            Message(
                role = "system",
                content = SYSTEM_PROMPT_INGREDIENTS
            ),
            Message(
                role = "user",
                content = listOf(
                    Content.TextContent(
                        text = "What cooking ingredients can you see in this fridge?"
                    ),
                    Content.ImageContent(
                        image_url = ImageUrl(
                            url = "data:image/jpeg;base64,$base64Image",
                            detail = "high"
                        )
                    )
                )
            )
        ),
        max_tokens = 500
    )

    val response = apiService.getChatCompletion(
        authorization = "Bearer $API_KEY",
        request = request
    )

    return response.body()?.choices?.firstOrNull()?.message?.content ?: ""
}
```

### Example Response

```
Eggs, Milk, Cheese, Butter, Tomatoes, Lettuce, Carrots, Bell peppers,
Chicken breast, Ground beef, Yogurt, Orange juice, Apples, Grapes,
Mustard, Mayonnaise, Ketchup
```

### Image Encoding

```kotlin
fun encodeImageToBase64(context: Context, uri: Uri): String {
    val inputStream = context.contentResolver.openInputStream(uri)
    val bytes = inputStream?.readBytes() ?: byteArrayOf()
    inputStream?.close()
    return Base64.encodeToString(bytes, Base64.NO_WRAP)
}
```

---

## Recipe Generation

### Function: generateRecipes()

### Purpose
Generates detailed recipes based on available ingredients and user preferences.

### System Prompt

```
You are a professional chef assistant. Generate exactly 5 creative and delicious
recipes using the provided ingredients. Each recipe should be practical and
achievable for home cooks.

Return your response as a valid JSON array with the following structure:
[
  {
    "name": "Recipe Name",
    "description": "A 2-3 sentence description of the dish",
    "ingredients": [
      {"name": "Ingredient", "quantity": "amount with unit"}
    ],
    "instructions": [
      {"step": "Detailed instruction", "approximate_time": "X minutes"}
    ],
    "estimated_total_time": "X minutes",
    "difficulty": "Easy|Medium|Hard",
    "serving_size": 4,
    "nutritional_info": "Brief nutritional highlights"
  }
]

Consider the user's preferences for cuisine type, difficulty level, and
nutritional goals when generating recipes.
```

### Request Structure

```kotlin
suspend fun generateRecipes(
    ingredients: List<String>,
    cuisine: String = "Any",
    difficulty: String = "Any",
    servingSize: Int = 4,
    nutritionalGoal: String = "Balanced"
): String {
    val ingredientList = ingredients.joinToString(", ")

    val userPrompt = """
        Available ingredients: $ingredientList

        Preferences:
        - Cuisine: $cuisine
        - Difficulty: $difficulty
        - Serving size: $servingSize
        - Nutritional goal: $nutritionalGoal

        Generate 5 recipes using these ingredients. You may include common
        pantry staples (salt, pepper, oil, etc.) even if not listed.
    """.trimIndent()

    val request = OpenAIChatRequest(
        model = "gpt-4o-mini",
        messages = listOf(
            Message(
                role = "system",
                content = SYSTEM_PROMPT_RECIPES
            ),
            Message(
                role = "user",
                content = userPrompt
            )
        ),
        max_tokens = 4000
    )

    val response = apiService.getChatCompletion(
        authorization = "Bearer $API_KEY",
        request = request
    )

    return response.body()?.choices?.firstOrNull()?.message?.content ?: "[]"
}
```

### Example Response

```json
[
  {
    "name": "Mediterranean Vegetable Omelette",
    "description": "A fluffy omelette packed with fresh vegetables and melted cheese. Perfect for a quick and nutritious breakfast or brunch.",
    "ingredients": [
      {"name": "Eggs", "quantity": "3 large"},
      {"name": "Bell pepper", "quantity": "1/2, diced"},
      {"name": "Tomatoes", "quantity": "1 medium, chopped"},
      {"name": "Cheese", "quantity": "1/4 cup, shredded"},
      {"name": "Butter", "quantity": "1 tablespoon"},
      {"name": "Salt", "quantity": "to taste"},
      {"name": "Pepper", "quantity": "to taste"}
    ],
    "instructions": [
      {
        "step": "Crack eggs into a bowl and whisk until well combined. Season with salt and pepper.",
        "approximate_time": "2 minutes"
      },
      {
        "step": "Heat butter in a non-stick pan over medium heat until melted and bubbling.",
        "approximate_time": "1 minute"
      },
      {
        "step": "Add diced bell pepper and sauté until slightly softened.",
        "approximate_time": "3 minutes"
      },
      {
        "step": "Pour in the beaten eggs and let them set slightly around the edges.",
        "approximate_time": "2 minutes"
      },
      {
        "step": "Add tomatoes and cheese to one half of the omelette.",
        "approximate_time": "1 minute"
      },
      {
        "step": "Fold the omelette in half and cook for another minute until cheese melts.",
        "approximate_time": "1 minute"
      }
    ],
    "estimated_total_time": "10 minutes",
    "difficulty": "Easy",
    "serving_size": 1,
    "nutritional_info": "High protein, low carb, good source of vitamins A and C"
  }
]
```

### JSON Parsing

```kotlin
fun parseRecipes(jsonString: String): List<Recipe> {
    return try {
        val gson = Gson()
        val type = object : TypeToken<List<Recipe>>() {}.type
        gson.fromJson(jsonString, type)
    } catch (e: Exception) {
        Log.e("RecipeParsing", "Failed to parse recipes: ${e.message}")
        emptyList()
    }
}
```

---

## Error Handling

### Network Errors

```kotlin
suspend fun safeApiCall<T>(call: suspend () -> Response<T>): Result<T> {
    return try {
        val response = call()
        if (response.isSuccessful) {
            response.body()?.let { Result.success(it) }
                ?: Result.failure(Exception("Empty response body"))
        } else {
            Result.failure(Exception("API Error: ${response.code()} - ${response.message()}"))
        }
    } catch (e: IOException) {
        Result.failure(Exception("Network error: ${e.message}"))
    } catch (e: Exception) {
        Result.failure(Exception("Unknown error: ${e.message}"))
    }
}
```

### Common Error Codes

| Code | Meaning | Solution |
|------|---------|----------|
| 401 | Invalid API key | Check API key configuration |
| 429 | Rate limit exceeded | Implement retry with backoff |
| 500 | Server error | Retry request |
| 503 | Service unavailable | Wait and retry |

### Retry Logic

```kotlin
suspend fun <T> retryWithBackoff(
    maxRetries: Int = 3,
    initialDelay: Long = 1000,
    maxDelay: Long = 10000,
    factor: Double = 2.0,
    block: suspend () -> T
): T {
    var currentDelay = initialDelay
    repeat(maxRetries - 1) { attempt ->
        try {
            return block()
        } catch (e: Exception) {
            Log.w("API", "Attempt ${attempt + 1} failed: ${e.message}")
        }
        delay(currentDelay)
        currentDelay = (currentDelay * factor).toLong().coerceAtMost(maxDelay)
    }
    return block() // Last attempt
}
```

---

## Token Usage & Cost

### Logging Token Usage

```kotlin
private fun logTokenUsage(usage: Usage?) {
    usage?.let {
        Log.d("OpenAI", """
            Token Usage:
            - Prompt tokens: ${it.prompt_tokens}
            - Completion tokens: ${it.completion_tokens}
            - Total tokens: ${it.total_tokens}
        """.trimIndent())
    }
}
```

### Estimated Costs (as of 2024)

| Model | Input | Output |
|-------|-------|--------|
| gpt-4o | $2.50 / 1M tokens | $10.00 / 1M tokens |
| gpt-4o-mini | $0.15 / 1M tokens | $0.60 / 1M tokens |

### Typical Usage Per Request

| Operation | Input Tokens | Output Tokens | Est. Cost |
|-----------|--------------|---------------|-----------|
| Image Analysis | ~1,000 | ~100 | ~$0.003 |
| Recipe Generation | ~500 | ~2,000 | ~$0.001 |

---

## Security Considerations

### API Key Management

**Current Implementation** (for development):
```kotlin
private val apiKey = "sk-..." // Hardcoded - NOT for production
```

**Recommended for Production**:

1. **BuildConfig** (better):
```kotlin
// build.gradle.kts
buildConfigField("String", "OPENAI_API_KEY", "\"${System.getenv("OPENAI_API_KEY")}\"")

// In code
private val apiKey = BuildConfig.OPENAI_API_KEY
```

2. **Backend Proxy** (best):
```kotlin
// Don't call OpenAI directly from app
// Route through your own backend
interface YourBackendApi {
    @POST("api/analyze-image")
    suspend fun analyzeImage(@Body image: ImageData): IngredientsResponse
}
```

---

## Complete API Flow Diagrams

### Ingredient Detection Flow

```
User captures image
        │
        ▼
┌───────────────────┐
│ encodeImageToBase64│
└─────────┬─────────┘
          │
          ▼
┌───────────────────────────────────────┐
│ OpenAIRepository.sendImageToOpenAI()  │
│                                       │
│ 1. Build request with system prompt   │
│ 2. Add image as base64 content        │
│ 3. Send to gpt-4o                     │
└─────────────────┬─────────────────────┘
                  │
                  ▼
┌───────────────────────────────────────┐
│ OpenAI API /v1/chat/completions       │
│ Model: gpt-4o (vision)                │
└─────────────────┬─────────────────────┘
                  │
                  ▼
┌───────────────────┐
│ Parse response    │
│ "Eggs, Milk, ..." │
└─────────┬─────────┘
          │
          ▼
┌───────────────────────────────┐
│ SharedViewModel.setDetected   │
│ Ingredients(ingredientsList)  │
└───────────────────────────────┘
```

### Recipe Generation Flow

```
User taps "Generate Recipes"
        │
        ▼
┌─────────────────────────────────────┐
│ OpenAIRepository.generateRecipes()  │
│                                     │
│ 1. Build prompt with ingredients    │
│ 2. Add user preferences             │
│ 3. Send to gpt-4o-mini              │
└─────────────────┬───────────────────┘
                  │
                  ▼
┌───────────────────────────────────────┐
│ OpenAI API /v1/chat/completions       │
│ Model: gpt-4o-mini                    │
└─────────────────┬─────────────────────┘
                  │
                  ▼
┌───────────────────┐
│ JSON Response     │
│ (5 recipes)       │
└─────────┬─────────┘
          │
          ▼
┌───────────────────────────────┐
│ parseRecipes(jsonString)      │
│ Gson -> List<Recipe>          │
└─────────────────┬─────────────┘
                  │
                  ▼
┌───────────────────────────────┐
│ SharedViewModel.setGenerated  │
│ Recipes(recipeList)           │
└───────────────────────────────┘
```

---

## Testing the API

### Test Connection

```kotlin
class OpenAIViewModel : ViewModel() {
    fun testConnection() {
        viewModelScope.launch(Dispatchers.IO) {
            try {
                val request = OpenAIChatRequest(
                    model = "gpt-4o-mini",
                    messages = listOf(
                        Message(role = "user", content = "Say 'Hello, Meal App!'")
                    ),
                    max_tokens = 50
                )

                val response = RetrofitInstance.api.getChatCompletion(
                    authorization = "Bearer $API_KEY",
                    request = request
                )

                if (response.isSuccessful) {
                    Log.d("API Test", "Success: ${response.body()?.choices?.first()?.message?.content}")
                } else {
                    Log.e("API Test", "Error: ${response.code()}")
                }
            } catch (e: Exception) {
                Log.e("API Test", "Exception: ${e.message}")
            }
        }
    }
}
```
