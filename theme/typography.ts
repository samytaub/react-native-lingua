export const fontFamily = {
  regular: 'Poppins_400Regular',
  medium: 'Poppins_500Medium',
  semiBold: 'Poppins_600SemiBold',
  bold: 'Poppins_700Bold',
} as const;

export const fontSize = {
  h1: 32,
  h2: 24,
  h3: 20,
  h4: 16,
  bodyLg: 16,
  bodyMd: 14,
  bodySm: 13,
  caption: 11,
} as const;

export const lineHeight = {
  h1: 38,   // 32 * 1.2
  h2: 31,   // 24 * 1.3
  h3: 26,   // 20 * 1.3
  h4: 22,   // 16 * 1.4
  bodyLg: 26, // 16 * 1.6
  bodyMd: 22, // 14 * 1.6
  bodySm: 21, // 13 * 1.6
  caption: 15, // 11 * 1.4
} as const;

export const typography = { fontFamily, fontSize, lineHeight } as const;
