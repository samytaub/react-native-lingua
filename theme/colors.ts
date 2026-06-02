export const colors = {
  primary: {
    linguaPurple: '#6C4EF5',
    linguaDeepPurple: '#5B3BF6',
    linguaBlue: '#4D88FF',
    linguaGreen: '#21C16B',
  },
  semantic: {
    success: '#21C16B',
    warning: '#FFCB00',
    streak: '#FF8A00',
    error: '#FF4D4F',
    info: '#4D88FF',
  },
  neutral: {
    textPrimary: '#001132',
    textSecondary: '#6B7280',
    border: '#E5E7EB',
    surface: '#F6F7FB',
    background: '#FFFFFF',
  },
} as const;

export type ColorToken =
  | typeof colors.primary[keyof typeof colors.primary]
  | typeof colors.semantic[keyof typeof colors.semantic]
  | typeof colors.neutral[keyof typeof colors.neutral];
