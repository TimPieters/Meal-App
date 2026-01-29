import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';
import { useAppStore } from '../store';
import {
  GradientBackground,
  TopBar,
  StandardButton,
} from '../components';
import { Colors, Typography } from '../constants';

interface Props {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Recipe'>;
  route: RouteProp<RootStackParamList, 'Recipe'>;
}

export const RecipeScreen: React.FC<Props> = ({ navigation, route }) => {
  const { recipeIndex } = route.params;
  const recipes = useAppStore((state) => state.recipes);
  const recipe = recipes[recipeIndex];

  const [activeTab, setActiveTab] = useState<'ingredients' | 'steps'>('ingredients');

  if (!recipe) {
    return (
      <GradientBackground>
        <TopBar showBackButton title="Recipe" />
        <View style={styles.centered}>
          <Text style={styles.errorText}>Recipe not found</Text>
        </View>
      </GradientBackground>
    );
  }

  const handleStartCooking = () => {
    navigation.navigate('CookAlong', { recipeIndex });
  };

  return (
    <GradientBackground>
      <TopBar
        showBackButton
        rightComponent={
          <TouchableOpacity>
            <Text style={styles.favoriteIcon}>♡</Text>
          </TouchableOpacity>
        }
      />

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header Image */}
        <View style={styles.imageContainer}>
          <View style={styles.imagePlaceholder}>
            <Text style={styles.imageText}>{recipe.name.charAt(0)}</Text>
          </View>
        </View>

        {/* Recipe Info */}
        <View style={styles.infoSection}>
          <Text style={styles.recipeName}>{recipe.name}</Text>
          <Text style={styles.recipeDescription}>{recipe.description}</Text>

          {/* Meta info */}
          <View style={styles.metaContainer}>
            <View style={styles.metaItem}>
              <Text style={styles.metaValue}>{recipe.estimated_total_time}</Text>
              <Text style={styles.metaLabel}>Time</Text>
            </View>
            <View style={styles.metaDivider} />
            <View style={styles.metaItem}>
              <Text style={styles.metaValue}>{recipe.difficulty}</Text>
              <Text style={styles.metaLabel}>Difficulty</Text>
            </View>
            <View style={styles.metaDivider} />
            <View style={styles.metaItem}>
              <Text style={styles.metaValue}>{recipe.serving_size}</Text>
              <Text style={styles.metaLabel}>Servings</Text>
            </View>
          </View>

          <Text style={styles.nutritionText}>{recipe.nutritional_info}</Text>
        </View>

        {/* Tab Switcher */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'ingredients' && styles.tabActive]}
            onPress={() => setActiveTab('ingredients')}
          >
            <Text style={[styles.tabText, activeTab === 'ingredients' && styles.tabTextActive]}>
              Ingredients ({recipe.ingredients.length})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'steps' && styles.tabActive]}
            onPress={() => setActiveTab('steps')}
          >
            <Text style={[styles.tabText, activeTab === 'steps' && styles.tabTextActive]}>
              Steps ({recipe.instructions.length})
            </Text>
          </TouchableOpacity>
        </View>

        {/* Tab Content */}
        <View style={styles.tabContent}>
          {activeTab === 'ingredients' ? (
            <View style={styles.ingredientsGrid}>
              {recipe.ingredients.map((ingredient, index) => (
                <View key={index} style={styles.ingredientItem}>
                  <View style={styles.ingredientIcon}>
                    <Text style={styles.ingredientEmoji}>🥗</Text>
                  </View>
                  <Text style={styles.ingredientName}>{ingredient.name}</Text>
                  <Text style={styles.ingredientQty}>{ingredient.quantity}</Text>
                </View>
              ))}
            </View>
          ) : (
            <View style={styles.stepsList}>
              {recipe.instructions.map((instruction, index) => (
                <View key={index} style={styles.stepItem}>
                  <View style={styles.stepNumber}>
                    <Text style={styles.stepNumberText}>{index + 1}</Text>
                  </View>
                  <View style={styles.stepContent}>
                    <Text style={styles.stepText}>{instruction.step}</Text>
                    <Text style={styles.stepTime}>{instruction.approximate_time}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Cook Along Button */}
        <View style={styles.bottomPadding}>
          <StandardButton
            title="Start Cook Along Mode"
            onPress={handleStartCooking}
          />
        </View>
      </ScrollView>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    ...Typography.body,
    color: Colors.text.secondary,
  },
  favoriteIcon: {
    fontSize: 24,
    color: Colors.white,
  },
  imageContainer: {
    height: 200,
    marginHorizontal: 24,
    marginTop: 16,
    borderRadius: 24,
    overflow: 'hidden',
  },
  imagePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageText: {
    fontSize: 64,
    color: Colors.white,
    fontWeight: 'bold',
  },
  infoSection: {
    padding: 24,
  },
  recipeName: {
    ...Typography.h2,
    color: Colors.white,
    marginBottom: 8,
  },
  recipeDescription: {
    ...Typography.body,
    color: Colors.text.secondary,
    marginBottom: 16,
  },
  metaContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  metaItem: {
    flex: 1,
    alignItems: 'center',
  },
  metaDivider: {
    width: 1,
    backgroundColor: Colors.text.disabled,
  },
  metaValue: {
    ...Typography.h4,
    color: Colors.white,
    marginBottom: 4,
  },
  metaLabel: {
    ...Typography.caption,
    color: Colors.text.tertiary,
  },
  nutritionText: {
    ...Typography.bodySmall,
    color: Colors.text.secondary,
    fontStyle: 'italic',
  },
  tabContainer: {
    flexDirection: 'row',
    marginHorizontal: 24,
    backgroundColor: Colors.cardBackground,
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 10,
  },
  tabActive: {
    backgroundColor: Colors.accent,
  },
  tabText: {
    ...Typography.label,
    color: Colors.text.secondary,
  },
  tabTextActive: {
    color: Colors.white,
  },
  tabContent: {
    padding: 24,
  },
  ingredientsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  ingredientItem: {
    width: '30%',
    backgroundColor: Colors.cardBackground,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  ingredientIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.inputBackground,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  ingredientEmoji: {
    fontSize: 24,
  },
  ingredientName: {
    ...Typography.caption,
    color: Colors.white,
    textAlign: 'center',
    marginBottom: 2,
  },
  ingredientQty: {
    ...Typography.caption,
    color: Colors.text.tertiary,
    textAlign: 'center',
  },
  stepsList: {
    gap: 16,
  },
  stepItem: {
    flexDirection: 'row',
    gap: 16,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepNumberText: {
    ...Typography.label,
    color: Colors.white,
    fontWeight: 'bold',
  },
  stepContent: {
    flex: 1,
  },
  stepText: {
    ...Typography.body,
    color: Colors.white,
    marginBottom: 4,
  },
  stepTime: {
    ...Typography.caption,
    color: Colors.accent,
  },
  bottomPadding: {
    padding: 24,
    paddingTop: 0,
  },
});
