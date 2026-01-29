export { Colors } from './colors';
export { Typography } from './typography';

export const Config = {
  // API Configuration
  OPENAI_API_URL: 'https://api.openai.com/v1',
  OPENAI_VISION_MODEL: 'gpt-4o',
  OPENAI_RECIPE_MODEL: 'gpt-4o-mini',

  // API Timeouts (in milliseconds)
  API_TIMEOUT: 60000,

  // App Configuration
  MAX_INGREDIENTS: 50,
  RECIPES_TO_GENERATE: 5,

  // Animation durations (in milliseconds)
  ANIMATION_DURATION: {
    fast: 200,
    normal: 300,
    slow: 500,
  },

  // Loading messages
  INGREDIENT_LOADING_MESSAGES: [
    'Looking at picture...',
    'Scanning fridge...',
    'Detecting ingredients...',
    'Preparing ingredient list...',
    'Almost done...',
  ],

  RECIPE_LOADING_MESSAGES: [
    'Checking out ingredients...',
    'Taking into account preferences...',
    'Considering cuisine options...',
    'Evaluating difficulty levels...',
    'Planning serving sizes...',
    'Analyzing nutritional balance...',
    'I have a good idea!',
    'Generating recipes...',
    'Finalizing details...',
  ],
} as const;
