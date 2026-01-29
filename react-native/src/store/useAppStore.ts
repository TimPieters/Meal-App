import { create } from 'zustand';
import { Recipe, AppState } from '../types';

export const useAppStore = create<AppState>((set, get) => ({
  // ============================================
  // IMAGE STATE
  // ============================================
  imageUri: null,
  setImageUri: (uri) => set({ imageUri: uri }),

  // ============================================
  // INGREDIENTS STATE
  // ============================================
  ingredients: [],
  setIngredients: (ingredients) => set({ ingredients }),

  addIngredient: (ingredient) => {
    const trimmed = ingredient.trim();
    if (trimmed && !get().ingredients.includes(trimmed)) {
      set((state) => ({
        ingredients: [...state.ingredients, trimmed],
      }));
    }
  },

  removeIngredient: (index) =>
    set((state) => ({
      ingredients: state.ingredients.filter((_, i) => i !== index),
    })),

  updateIngredient: (index, value) => {
    const trimmed = value.trim();
    if (trimmed) {
      set((state) => ({
        ingredients: state.ingredients.map((item, i) =>
          i === index ? trimmed : item
        ),
      }));
    }
  },

  clearIngredients: () => set({ ingredients: [] }),

  // ============================================
  // RECIPES STATE
  // ============================================
  recipes: [],
  setRecipes: (recipes) => set({ recipes }),

  selectedRecipeIndex: null,
  selectRecipe: (index) => set({ selectedRecipeIndex: index }),

  getSelectedRecipe: () => {
    const { recipes, selectedRecipeIndex } = get();
    return selectedRecipeIndex !== null ? recipes[selectedRecipeIndex] : null;
  },

  // ============================================
  // LOADING STATES
  // ============================================
  isDetectingIngredients: false,
  setIsDetectingIngredients: (value) => set({ isDetectingIngredients: value }),

  isGeneratingRecipes: false,
  setIsGeneratingRecipes: (value) => set({ isGeneratingRecipes: value }),

  // ============================================
  // RESET
  // ============================================
  reset: () =>
    set({
      imageUri: null,
      ingredients: [],
      recipes: [],
      selectedRecipeIndex: null,
      isDetectingIngredients: false,
      isGeneratingRecipes: false,
    }),
}));
