export const Colors = {
  // Primary palette
  primary: '#1A4D4D',
  primaryDark: '#0D2626',
  primaryLight: '#2A6D6D',

  // Accent colors
  accent: '#4CAF50',
  accentDark: '#388E3C',
  accentLight: '#81C784',

  // Neutral colors
  white: '#FFFFFF',
  black: '#000000',
  gray: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#EEEEEE',
    300: '#E0E0E0',
    400: '#BDBDBD',
    500: '#9E9E9E',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
  },

  // Semantic colors
  error: '#F44336',
  warning: '#FF9800',
  success: '#4CAF50',
  info: '#2196F3',

  // Transparency
  overlay: 'rgba(0, 0, 0, 0.5)',
  cardBackground: 'rgba(255, 255, 255, 0.1)',
  inputBackground: 'rgba(255, 255, 255, 0.15)',

  // Gradient colors
  gradient: {
    start: '#1A4D4D',
    end: '#0D2626',
  },

  // Text colors
  text: {
    primary: '#FFFFFF',
    secondary: 'rgba(255, 255, 255, 0.8)',
    tertiary: 'rgba(255, 255, 255, 0.6)',
    disabled: 'rgba(255, 255, 255, 0.4)',
  },
} as const;

export type ColorKey = keyof typeof Colors;
