/**
 * NÉCESS. — Design tokens
 * Source couleur : #5F7161 (Vert Sauge)
 * Basé sur Material Design 3 — voir docs/necess-design-tokens.md
 */

type Palette = {
  text: string;
  tint: string;
  background: string;
  foreground: string;
  card: string;
  cardForeground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  accent: string;
  accentForeground: string;
  destructive: string;
  destructiveForeground: string;
  border: string;
  input: string;
  onSurface: string;
  onSurfaceVariant: string;
  surfaceContainer: string;
  surfaceContainerLow: string;
  outline: string;
  outlineVariant: string;
  tertiary: string;
  tertiaryContainer: string;
  onTertiaryContainer: string;
  primaryContainer: string;
  onPrimaryContainer: string;
};

const colors: { light: Palette; dark: Palette; radius: number } = {
  light: {
    // Aliases legacy
    text: '#191C1A',
    tint: '#4A6050',

    // Surfaces (MD3 Neutral T98 → blanc légèrement teinté de vert)
    background: '#F4F8F4',
    foreground: '#191C1A',

    // Cards / surfaces élevées
    card: '#EEF3EE',
    cardForeground: '#191C1A',

    // Primary — Vert Sauge (actions principales)
    primary: '#4A6050',
    primaryForeground: '#FFFFFF',

    // Secondary — Vert neutre (accents, filtres)
    secondary: '#D5E8D5',
    secondaryForeground: '#243727',

    // Muted / sous-éléments
    muted: '#E8EEE8',
    mutedForeground: '#3F4940',

    // Accent — Sable doré (prix, badges)
    accent: '#F0D8A5',
    accentForeground: '#3A2F13',

    // Destructive
    destructive: '#BA1A1A',
    destructiveForeground: '#FFFFFF',

    // Bordures
    border: '#BEC9BE',
    input: '#BEC9BE',

    // Tokens MD3 supplémentaires
    onSurface: '#191C1A',
    onSurfaceVariant: '#3F4940',
    surfaceContainer: '#E8EEE8',
    surfaceContainerLow: '#EEF3EE',
    outline: '#6F796F',
    outlineVariant: '#BEC9BE',
    tertiary: '#6B5D3F',
    tertiaryContainer: '#F0D8A5',
    onTertiaryContainer: '#3A2F13',
    primaryContainer: '#C6DBCA',
    onPrimaryContainer: '#203525',
  },

  dark: {
    text: '#E2E3DE',
    tint: '#AABFAE',

    background: '#111411',
    foreground: '#E2E3DE',

    card: '#1C201C',
    cardForeground: '#E2E3DE',

    primary: '#AABFAE',
    primaryForeground: '#203525',

    secondary: '#3D5640',
    secondaryForeground: '#D5E8D5',

    muted: '#2A2E2A',
    mutedForeground: '#C2C9C0',

    accent: '#513E24',
    accentForeground: '#F0D8A5',

    destructive: '#FFB4AB',
    destructiveForeground: '#690005',

    border: '#3F4940',
    input: '#3F4940',

    onSurface: '#E2E3DE',
    onSurfaceVariant: '#C2C9C0',
    surfaceContainer: '#202420',
    surfaceContainerLow: '#1C201C',
    outline: '#899289',
    outlineVariant: '#3F4940',
    tertiary: '#D4BC8B',
    tertiaryContainer: '#513E24',
    onTertiaryContainer: '#F0D8A5',
    primaryContainer: '#354A38',
    onPrimaryContainer: '#C6DBCA',
  },

  // Border radius MD3 — arrondi standard
  radius: 12,
};

export default colors;
