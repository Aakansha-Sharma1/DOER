
import { StyleSheet, View, ViewProps, Platform } from 'react-native';
import { useThemeColor } from '@/hooks/use-theme-color';

// Simulated Glassmorphism since we cannot install expo-blur
export function GlassView({ style, ...props }: ViewProps) {
  const backgroundColor = useThemeColor({}, 'background');
  
  return (
    <View
      style={[
        styles.glass,
        { backgroundColor: Platform.OS === 'web' ? 'rgba(255,255,255,0.7)' : backgroundColor, opacity: 0.95 },
        style
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  glass: {
    // Backdrop filter is web only, for native we rely on opacity/color
    // @ts-ignore
    ...Platform.select({
      web: {
        backdropFilter: 'blur(10px)',
      },
      default: {
        // Native fallback
      }
    }),
  },
});
