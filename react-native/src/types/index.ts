// ============================================
// RECIPE TYPES
// ============================================

export interface Recipe {
  name: string;
  description: string;
  ingredients: Ingredient[];
  instructions: Instruction[];
  estimated_total_time: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  serving_size: number;
  nutritional_info: string;
}

export interface Ingredient {
  name: string;
  quantity: string;
}

export interface Instruction {
  step: string;
  approximate_time: string;
}

// ============================================
// API TYPES
// ============================================

export interface OpenAIMessage {
  role: 'system' | 'user' | 'assistant';
  content: string | OpenAIContent[];
}

export interface OpenAIContent {
  type: 'text' | 'image_url';
  text?: string;
  image_url?: {
    url: string;
    detail?: 'low' | 'high' | 'auto';
  };
}

export interface OpenAIChatRequest {
  model: string;
  messages: OpenAIMessage[];
  max_tokens?: number;
  temperature?: number;
}

export interface OpenAIResponse {
  id: string;
  choices: OpenAIChoice[];
  usage?: OpenAIUsage;
}

export interface OpenAIChoice {
  index: number;
  message: {
    role: string;
    content: string;
  };
  finish_reason: string;
}

export interface OpenAIUsage {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
}

// ============================================
// APP STATE TYPES
// ============================================

export interface AppState {
  // Image
  imageUri: string | null;
  setImageUri: (uri: string | null) => void;

  // Ingredients
  ingredients: string[];
  setIngredients: (ingredients: string[]) => void;
  addIngredient: (ingredient: string) => void;
  removeIngredient: (index: number) => void;
  updateIngredient: (index: number, value: string) => void;
  clearIngredients: () => void;

  // Recipes
  recipes: Recipe[];
  setRecipes: (recipes: Recipe[]) => void;
  selectedRecipeIndex: number | null;
  selectRecipe: (index: number) => void;
  getSelectedRecipe: () => Recipe | null;

  // Loading states
  isDetectingIngredients: boolean;
  setIsDetectingIngredients: (value: boolean) => void;
  isGeneratingRecipes: boolean;
  setIsGeneratingRecipes: (value: boolean) => void;

  // Reset
  reset: () => void;
}

// ============================================
// NAVIGATION TYPES
// ============================================

export type RootStackParamList = {
  Onboarding: undefined;
  Camera: undefined;
  ImagePreview: undefined;
  Ingredient: undefined;
  Meal: undefined;
  Recipe: { recipeIndex: number };
  CookAlong: { recipeIndex: number };
};

// ============================================
// COMPONENT PROP TYPES
// ============================================

export interface OnboardingPage {
  title: string;
  description: string;
  animation: any; // Lottie animation source
}

export interface IngredientCardProps {
  ingredient: string;
  index: number;
  onEdit: (newValue: string) => void;
  onDelete: () => void;
}

export interface RecipeCardProps {
  recipe: Recipe;
  index: number;
  onPress: () => void;
}

export interface StepCardProps {
  instruction: Instruction;
  stepNumber: number;
  isActive: boolean;
}

export interface TimerProps {
  duration: number; // in seconds
  isRunning: boolean;
  onComplete: () => void;
}
