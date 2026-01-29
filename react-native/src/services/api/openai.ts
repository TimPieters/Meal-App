import axios, { AxiosInstance } from 'axios';
import * as FileSystem from 'expo-file-system';
import { Config } from '../../constants';
import {
  Recipe,
  OpenAIChatRequest,
  OpenAIResponse,
  OpenAIMessage,
} from '../../types';

// Create axios instance
const createApiClient = (apiKey: string): AxiosInstance => {
  return axios.create({
    baseURL: Config.OPENAI_API_URL,
    timeout: Config.API_TIMEOUT,
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
  });
};

// System prompts
const INGREDIENT_DETECTION_PROMPT = `You are a helpful assistant that analyzes images of refrigerators and identifies cooking ingredients.

Instructions:
- List all cooking ingredients you can identify
- Return ONLY a comma-separated list of ingredients
- Capitalize the first letter of each ingredient
- Avoid brand names, use generic ingredient names
- List each ingredient only once
- Be specific (e.g., "Cheddar cheese" not just "cheese")
- Include visible quantities if obvious (e.g., "2 eggs")`;

const RECIPE_GENERATION_PROMPT = `You are a professional chef assistant. Generate exactly 5 recipes using the provided ingredients.

Return your response as a valid JSON array with this exact structure:
[
  {
    "name": "Recipe Name",
    "description": "A 2-3 sentence description of the dish",
    "ingredients": [
      { "name": "Ingredient Name", "quantity": "Amount needed" }
    ],
    "instructions": [
      { "step": "Detailed step instruction", "approximate_time": "X minutes" }
    ],
    "estimated_total_time": "X minutes",
    "difficulty": "Easy|Medium|Hard",
    "serving_size": 4,
    "nutritional_info": "Brief nutritional summary"
  }
]

Requirements:
- Use primarily the ingredients provided
- Include common pantry items as needed (salt, pepper, oil, etc.)
- Make instructions detailed and beginner-friendly
- Include time estimates for each step
- Vary the difficulty levels across recipes
- Return ONLY valid JSON, no additional text`;

/**
 * Analyze a fridge image and extract ingredients
 */
export const analyzeImage = async (
  imageUri: string,
  apiKey: string
): Promise<string[]> => {
  const api = createApiClient(apiKey);

  // Read image and convert to base64
  const base64Image = await FileSystem.readAsStringAsync(imageUri, {
    encoding: FileSystem.EncodingType.Base64,
  });

  const messages: OpenAIMessage[] = [
    {
      role: 'system',
      content: INGREDIENT_DETECTION_PROMPT,
    },
    {
      role: 'user',
      content: [
        {
          type: 'text',
          text: 'What cooking ingredients can you see in this refrigerator?',
        },
        {
          type: 'image_url',
          image_url: {
            url: `data:image/jpeg;base64,${base64Image}`,
            detail: 'high',
          },
        },
      ],
    },
  ];

  const request: OpenAIChatRequest = {
    model: Config.OPENAI_VISION_MODEL,
    messages,
    max_tokens: 500,
  };

  try {
    const response = await api.post<OpenAIResponse>('/chat/completions', request);
    const content = response.data.choices[0]?.message?.content || '';

    // Parse comma-separated ingredients
    const ingredients = content
      .split(',')
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    console.log('Detected ingredients:', ingredients);
    console.log('Token usage:', response.data.usage);

    return ingredients;
  } catch (error) {
    console.error('Image analysis failed:', error);
    throw new Error('Failed to analyze image. Please try again.');
  }
};

/**
 * Generate recipes from a list of ingredients
 */
export const generateRecipes = async (
  ingredients: string[],
  apiKey: string,
  options?: {
    cuisine?: string;
    difficulty?: string;
    servingSize?: number;
  }
): Promise<Recipe[]> => {
  const api = createApiClient(apiKey);

  const ingredientList = ingredients.join(', ');
  const optionsText = options
    ? `\nPreferences: ${options.cuisine ? `Cuisine: ${options.cuisine}. ` : ''}${options.difficulty ? `Difficulty: ${options.difficulty}. ` : ''}${options.servingSize ? `Serving size: ${options.servingSize}.` : ''}`
    : '';

  const messages: OpenAIMessage[] = [
    {
      role: 'system',
      content: RECIPE_GENERATION_PROMPT,
    },
    {
      role: 'user',
      content: `Available ingredients: ${ingredientList}${optionsText}

Generate 5 diverse recipes using these ingredients.`,
    },
  ];

  const request: OpenAIChatRequest = {
    model: Config.OPENAI_RECIPE_MODEL,
    messages,
    max_tokens: 4000,
    temperature: 0.7,
  };

  try {
    const response = await api.post<OpenAIResponse>('/chat/completions', request);
    const content = response.data.choices[0]?.message?.content || '[]';

    console.log('Token usage:', response.data.usage);

    // Parse JSON response
    const recipes: Recipe[] = JSON.parse(content);

    if (!Array.isArray(recipes) || recipes.length === 0) {
      throw new Error('Invalid recipe response format');
    }

    return recipes;
  } catch (error) {
    console.error('Recipe generation failed:', error);
    if (error instanceof SyntaxError) {
      throw new Error('Failed to parse recipe data. Please try again.');
    }
    throw new Error('Failed to generate recipes. Please try again.');
  }
};

/**
 * Test API connection
 */
export const testConnection = async (apiKey: string): Promise<boolean> => {
  const api = createApiClient(apiKey);

  try {
    const response = await api.post<OpenAIResponse>('/chat/completions', {
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: 'Hello' }],
      max_tokens: 5,
    });

    return response.data.choices.length > 0;
  } catch (error) {
    console.error('API connection test failed:', error);
    return false;
  }
};
