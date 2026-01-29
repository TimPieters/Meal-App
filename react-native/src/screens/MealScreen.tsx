import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { useAppStore } from '../store';
import {
  GradientBackground,
  TopBar,
  RecipeCard,
} from '../components';
import { Colors, Typography } from '../constants';

interface Props {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Meal'>;
}

export const MealScreen: React.FC<Props> = ({ navigation }) => {
  const recipes = useAppStore((state) => state.recipes);
  const selectRecipe = useAppStore((state) => state.selectRecipe);

  const handleRecipePress = (index: number) => {
    selectRecipe(index);
    navigation.navigate('Recipe', { recipeIndex: index });
  };

  return (
    <GradientBackground>
      <TopBar showBackButton title="Recipes" />

      <View style={styles.header}>
        <Text style={styles.title}>Your Personalized Recipes</Text>
        <Text style={styles.subtitle}>
          {recipes.length} recipe{recipes.length !== 1 ? 's' : ''} generated
          based on your ingredients
        </Text>
      </View>

      <FlatList
        data={recipes}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <RecipeCard
            recipe={item}
            index={index}
            onPress={() => handleRecipePress(index)}
          />
        )}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No recipes generated yet.</Text>
          </View>
        }
      />
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
  },
  title: {
    ...Typography.h3,
    color: Colors.white,
    marginBottom: 4,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.text.secondary,
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: 24,
    paddingTop: 16,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    ...Typography.body,
    color: Colors.text.secondary,
  },
});
