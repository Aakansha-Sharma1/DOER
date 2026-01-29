
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { StyleSheet, View } from 'react-native';

export type BadgeProps = {
  text: string;
  variant?: 'default' | 'high' | 'medium' | 'low' | 'success';
  size?: 'sm' | 'md' | 'lg';
};

export function Badge({ text, variant = 'default', size = 'md' }: BadgeProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const getBackgroundColor = () => {
    switch (variant) {
      case 'high': return theme.error;
      case 'medium': return theme.warning;
      case 'low': return theme.info;
      case 'success': return theme.success;
      default: return theme.tint;
    }
  };

  const getTextColor = () => {
     if (variant === 'low') return '#000'; // Yellow needs dark text
     return '#fff';
  };

  return (
    <View style={[styles.badge, { backgroundColor: getBackgroundColor() }, size === 'lg' && styles.lg, size === 'sm' && styles.sm]}>
      <ThemedText style={[styles.text, { color: getTextColor() }, size === 'lg' && styles.textLg, size === 'sm' && styles.textSm]}>
        {text}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  sm: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  lg: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  text: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  textSm: {
    fontSize: 10,
  },
  textLg: {
    fontSize: 14,
  },
});
