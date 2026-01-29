import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import { Colors, Typography } from '../../constants';

interface Props {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const StandardButton: React.FC<Props> = ({
  title,
  onPress,
  disabled = false,
  loading = false,
  variant = 'primary',
  size = 'medium',
  style,
  textStyle,
}) => {
  const isDisabled = disabled || loading;

  const buttonStyles: ViewStyle[] = [
    styles.button,
    styles[`button_${variant}`],
    styles[`button_${size}`],
    isDisabled && styles.button_disabled,
    style,
  ].filter(Boolean) as ViewStyle[];

  const textStyles: TextStyle[] = [
    styles.text,
    styles[`text_${variant}`],
    styles[`text_${size}`],
    isDisabled && styles.text_disabled,
    textStyle,
  ].filter(Boolean) as TextStyle[];

  return (
    <TouchableOpacity
      style={buttonStyles}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'outline' ? Colors.accent : Colors.white}
          size="small"
        />
      ) : (
        <Text style={textStyles}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    elevation: 4,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },

  // Variants
  button_primary: {
    backgroundColor: Colors.accent,
  },
  button_secondary: {
    backgroundColor: Colors.primaryLight,
  },
  button_outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: Colors.white,
    elevation: 0,
    shadowOpacity: 0,
  },

  // Sizes
  button_small: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    minWidth: 80,
  },
  button_medium: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    minWidth: 120,
  },
  button_large: {
    paddingVertical: 18,
    paddingHorizontal: 32,
    minWidth: 160,
  },

  button_disabled: {
    opacity: 0.5,
  },

  // Text styles
  text: {
    ...Typography.button,
    color: Colors.white,
  },
  text_primary: {},
  text_secondary: {},
  text_outline: {
    color: Colors.white,
  },
  text_small: {
    ...Typography.buttonSmall,
  },
  text_medium: {
    ...Typography.button,
  },
  text_large: {
    ...Typography.button,
    fontSize: 18,
  },
  text_disabled: {},
});
