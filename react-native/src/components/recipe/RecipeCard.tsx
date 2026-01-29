import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { Recipe } from '../../types';
import { Colors, Typography } from '../../constants';

interface Props {
  recipe: Recipe;
  index: number;
  onPress: () => void;
}

export const RecipeCard: React.FC<Props> = ({ recipe, index, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.imageContainer}>
        <View style={styles.imagePlaceholder}>
          <Text style={styles.imageText}>{recipe.name.charAt(0)}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={2}>
          {recipe.name}
        </Text>

        <Text style={styles.description} numberOfLines={2}>
          {recipe.description}
        </Text>

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Text style={styles.metaIcon}>⏱</Text>
            <Text style={styles.metaText}>{recipe.estimated_total_time}</Text>
          </View>

          <View style={styles.metaItem}>
            <Text style={styles.metaIcon}>📊</Text>
            <Text style={styles.metaText}>{recipe.difficulty}</Text>
          </View>

          <View style={styles.metaItem}>
            <Text style={styles.metaIcon}>👥</Text>
            <Text style={styles.metaText}>{recipe.serving_size}</Text>
          </View>
        </View>
      </View>

      <View style={styles.arrow}>
        <Text style={styles.arrowText}>{'>'}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  imageContainer: {
    width: 80,
    height: 80,
    borderRadius: 12,
    overflow: 'hidden',
    marginRight: 12,
  },
  imagePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageText: {
    fontSize: 32,
    color: Colors.white,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  name: {
    ...Typography.h4,
    color: Colors.white,
    marginBottom: 4,
  },
  description: {
    ...Typography.bodySmall,
    color: Colors.text.secondary,
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaIcon: {
    fontSize: 12,
  },
  metaText: {
    ...Typography.caption,
    color: Colors.text.tertiary,
  },
  arrow: {
    padding: 8,
  },
  arrowText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
});
