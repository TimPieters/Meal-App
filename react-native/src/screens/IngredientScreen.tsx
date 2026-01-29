import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { useAppStore } from '../store';
import { generateRecipes } from '../services';
import {
  GradientBackground,
  TopBar,
  StandardButton,
  SegmentedProgressBar,
  LoadingScreen,
  IngredientCard,
} from '../components';
import { Colors, Typography } from '../constants';

// TODO: Move to environment variable
const API_KEY = 'your-api-key-here';

interface Props {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Ingredient'>;
}

export const IngredientScreen: React.FC<Props> = ({ navigation }) => {
  const [newIngredient, setNewIngredient] = useState('');

  const ingredients = useAppStore((state) => state.ingredients);
  const addIngredient = useAppStore((state) => state.addIngredient);
  const removeIngredient = useAppStore((state) => state.removeIngredient);
  const updateIngredient = useAppStore((state) => state.updateIngredient);
  const setRecipes = useAppStore((state) => state.setRecipes);
  const isGenerating = useAppStore((state) => state.isGeneratingRecipes);
  const setIsGenerating = useAppStore((state) => state.setIsGeneratingRecipes);

  const handleAddIngredient = () => {
    if (newIngredient.trim()) {
      addIngredient(newIngredient.trim());
      setNewIngredient('');
    }
  };

  const handleGenerateRecipes = async () => {
    if (ingredients.length === 0) {
      Alert.alert('No Ingredients', 'Please add at least one ingredient.');
      return;
    }

    setIsGenerating(true);

    try {
      const recipes = await generateRecipes(ingredients, API_KEY);
      setRecipes(recipes);
      navigation.navigate('Meal');
    } catch (error) {
      Alert.alert(
        'Generation Failed',
        'Failed to generate recipes. Please try again.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsGenerating(false);
    }
  };

  if (isGenerating) {
    return <LoadingScreen type="recipes" />;
  }

  return (
    <GradientBackground>
      <TopBar showBackButton title="Ingredients" />
      <SegmentedProgressBar currentStep={2} totalSteps={3} />

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Detected Ingredients</Text>
          <Text style={styles.subtitle}>
            {ingredients.length} ingredient{ingredients.length !== 1 ? 's' : ''} found.
            Add or remove as needed.
          </Text>
        </View>

        <FlatList
          data={ingredients}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item, index }) => (
            <IngredientCard
              ingredient={item}
              index={index}
              onEdit={(newValue) => updateIngredient(index, newValue)}
              onDelete={() => removeIngredient(index)}
            />
          )}
          style={styles.list}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No ingredients yet.</Text>
              <Text style={styles.emptySubtext}>Add some below!</Text>
            </View>
          }
        />

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={newIngredient}
            onChangeText={setNewIngredient}
            placeholder="Add ingredient..."
            placeholderTextColor={Colors.text.disabled}
            onSubmitEditing={handleAddIngredient}
            returnKeyType="done"
          />
          <StandardButton
            title="Add"
            onPress={handleAddIngredient}
            size="small"
            disabled={!newIngredient.trim()}
          />
        </View>

        <View style={styles.bottomContainer}>
          <StandardButton
            title="Generate Recipes"
            onPress={handleGenerateRecipes}
            disabled={ingredients.length === 0}
          />
        </View>
      </KeyboardAvoidingView>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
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
  emptySubtext: {
    ...Typography.bodySmall,
    color: Colors.text.tertiary,
    marginTop: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 12,
  },
  input: {
    flex: 1,
    backgroundColor: Colors.inputBackground,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: Colors.white,
    ...Typography.body,
  },
  bottomContainer: {
    padding: 24,
  },
});
