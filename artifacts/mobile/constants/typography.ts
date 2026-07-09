/**
 * NÉCESS. — Typography tokens
 * Police : Geist Sans SemiBold (primary) + Regular (secondary)
 * Basé sur MD3 Type Scale
 */
export const font = {
  semibold: 'GeistSans-SemiBold',
  regular:  'GeistSans-Regular',
} as const;

/**
 * MD3 Type Scale — valeurs en sp (≈ px sur mobile)
 * Source : typography-type-scale.md
 */
export const typeScale = {
  // Display
  displayLarge:  { size: 57, lineHeight: 64, weight: '600' as const, tracking: -0.25 },
  displayMedium: { size: 45, lineHeight: 52, weight: '600' as const, tracking: 0 },
  displaySmall:  { size: 36, lineHeight: 44, weight: '600' as const, tracking: 0 },

  // Headline
  headlineLarge:  { size: 32, lineHeight: 40, weight: '600' as const, tracking: 0 },
  headlineMedium: { size: 28, lineHeight: 36, weight: '600' as const, tracking: 0 },
  headlineSmall:  { size: 24, lineHeight: 32, weight: '600' as const, tracking: 0 },

  // Title
  titleLarge:  { size: 22, lineHeight: 28, weight: '600' as const, tracking: 0 },
  titleMedium: { size: 16, lineHeight: 24, weight: '600' as const, tracking: 0.15 },
  titleSmall:  { size: 14, lineHeight: 20, weight: '600' as const, tracking: 0.1 },

  // Body
  bodyLarge:  { size: 16, lineHeight: 24, weight: '400' as const, tracking: 0.5 },
  bodyMedium: { size: 14, lineHeight: 20, weight: '400' as const, tracking: 0.25 },
  bodySmall:  { size: 12, lineHeight: 16, weight: '400' as const, tracking: 0.4 },

  // Label
  labelLarge:  { size: 14, lineHeight: 20, weight: '600' as const, tracking: 0.1 },
  labelMedium: { size: 12, lineHeight: 16, weight: '600' as const, tracking: 0.5 },
  labelSmall:  { size: 11, lineHeight: 16, weight: '600' as const, tracking: 0.5 },
} as const;
