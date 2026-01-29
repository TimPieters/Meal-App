import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Modal,
} from 'react-native';
import { Colors, Typography } from '../../constants';
import { StandardButton } from '../common/StandardButton';

interface Props {
  ingredient: string;
  index: number;
  onEdit: (newValue: string) => void;
  onDelete: () => void;
}

export const IngredientCard: React.FC<Props> = ({
  ingredient,
  index,
  onEdit,
  onDelete,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(ingredient);

  const handleSave = () => {
    if (editValue.trim()) {
      onEdit(editValue.trim());
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditValue(ingredient);
    setIsEditing(false);
  };

  return (
    <>
      <View style={styles.card}>
        <View style={styles.indexBadge}>
          <Text style={styles.indexText}>{index + 1}</Text>
        </View>

        <Text style={styles.ingredientText} numberOfLines={1}>
          {ingredient}
        </Text>

        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => setIsEditing(true)}
          >
            <Text style={styles.actionIcon}>Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.deleteButton]}
            onPress={onDelete}
          >
            <Text style={[styles.actionIcon, styles.deleteIcon]}>X</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Edit Modal */}
      <Modal
        visible={isEditing}
        transparent
        animationType="fade"
        onRequestClose={handleCancel}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Edit Ingredient</Text>

            <TextInput
              style={styles.input}
              value={editValue}
              onChangeText={setEditValue}
              autoFocus
              selectTextOnFocus
              onSubmitEditing={handleSave}
            />

            <View style={styles.modalActions}>
              <StandardButton
                title="Cancel"
                onPress={handleCancel}
                variant="outline"
                size="small"
              />
              <StandardButton
                title="Save"
                onPress={handleSave}
                size="small"
              />
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBackground,
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  indexBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  indexText: {
    ...Typography.bodySmall,
    color: Colors.white,
    fontWeight: 'bold',
  },
  ingredientText: {
    ...Typography.body,
    color: Colors.white,
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    padding: 8,
    borderRadius: 6,
    backgroundColor: Colors.inputBackground,
  },
  deleteButton: {
    backgroundColor: 'rgba(244, 67, 54, 0.2)',
  },
  actionIcon: {
    ...Typography.caption,
    color: Colors.white,
  },
  deleteIcon: {
    color: Colors.error,
  },

  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    backgroundColor: Colors.primary,
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 340,
  },
  modalTitle: {
    ...Typography.h4,
    color: Colors.white,
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    backgroundColor: Colors.inputBackground,
    borderRadius: 8,
    padding: 12,
    color: Colors.white,
    fontSize: 16,
    marginBottom: 16,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
});
