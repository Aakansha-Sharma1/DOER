
import { Platform } from 'react-native';

const tintColorLight = '#6B9F3E';
const tintColorDark = '#6B9F3E';

export const Colors = {
  light: {
    text: '#000000',
    textSecondary: '#4B5563',
    background: '#FFFFFF',
    tint: tintColorLight,
    icon: '#000000',
    tabIconDefault: '#9CA3AF',
    tabIconSelected: tintColorLight,
    primary: '#000000',
    accent: '#6B9F3E',
    card: '#FFFFFF',
    border: '#E5E7EB',
    error: '#DC2626',   // High Priority
    warning: '#F59E0B', // Medium Priority
    info: '#FCD34D',    // Low Priority
    success: '#6B9F3E',
  },
  dark: {
    text: '#FFFFFF',
    textSecondary: '#9CA3AF',
    background: '#000000',
    tint: tintColorDark,
    icon: '#FFFFFF',
    tabIconDefault: '#4B5563',
    tabIconSelected: tintColorDark,
    primary: '#FFFFFF',
    accent: '#6B9F3E',
    card: '#111111',
    border: '#374151',
    error: '#EF4444',
    warning: '#FBBF24',
    info: '#FDE68A',
    success: '#6B9F3E',
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: 'System',
    serif: 'Times New Roman',
    mono: 'Courier New',
  },
  android: {
    sans: 'sans-serif',
    serif: 'serif',
    mono: 'monospace',
  },
  default: {
    sans: 'sans-serif',
    serif: 'serif',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
