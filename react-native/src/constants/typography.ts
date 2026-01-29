import { TextStyle } from 'react-native';

export const Typography = {
  // Headings
  h1: {
    fontSize: 32,
    fontWeight: 'bold',
    lineHeight: 40,
  } as TextStyle,

  h2: {
    fontSize: 24,
    fontWeight: 'bold',
    lineHeight: 32,
  } as TextStyle,

  h3: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 28,
  } as TextStyle,

  h4: {
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 24,
  } as TextStyle,

  // Body text
  body: {
    fontSize: 16,
    fontWeight: 'normal',
    lineHeight: 24,
  } as TextStyle,

  bodySmall: {
    fontSize: 14,
    fontWeight: 'normal',
    lineHeight: 20,
  } as TextStyle,

  // Captions and labels
  caption: {
    fontSize: 12,
    fontWeight: 'normal',
    lineHeight: 16,
  } as TextStyle,

  label: {
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
  } as TextStyle,

  // Buttons
  button: {
    fontSize: 16,
    fontWeight: 'bold',
    lineHeight: 24,
  } as TextStyle,

  buttonSmall: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
  } as TextStyle,
} as const;

export type TypographyKey = keyof typeof Typography;
