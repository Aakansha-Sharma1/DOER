
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ActivityIndicator, StyleProp, StyleSheet, TextStyle, TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { IconSymbol, IconSymbolName } from './icon-symbol';

export type ButtonProps = TouchableOpacityProps & {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: IconSymbolName | string;
  textStyle?: StyleProp<TextStyle>;
};

export function Button({ 
  title, 
  variant = 'primary', 
  size = 'md', 
  loading = false,
  icon,
  style, 
  textStyle,
  disabled,
  ...otherProps 
}: ButtonProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const getBackgroundColor = () => {
    if (disabled) return theme.border;
    if (variant === 'primary') return theme.primary;
    if (variant === 'secondary') return theme.accent;
    if (variant === 'outline') return 'transparent';
    if (variant === 'ghost') return 'transparent';
    return theme.primary;
  };

  const getTextColor = () => {
    if (disabled) return theme.textSecondary;
    if (variant === 'primary') return theme.background; // Contrast text
    if (variant === 'secondary') return '#fff';
    if (variant === 'outline') return theme.primary;
    if (variant === 'ghost') return theme.primary;
    return theme.background;
  };

  const getBorderColor = () => {
    if (disabled) return 'transparent';
    if (variant === 'outline') return theme.primary;
    return 'transparent';
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: getBackgroundColor(), borderColor: getBorderColor(), borderWidth: variant === 'outline' ? 1 : 0 },
        size === 'sm' && styles.sm,
        size === 'md' && styles.md,
        size === 'lg' && styles.lg,
        style,
      ]}
      disabled={disabled || loading}
      {...otherProps}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} />
      ) : (
        <>
          {icon && <IconSymbol name={icon as IconSymbolName} size={18} color={getTextColor()} style={{ marginRight: 8 }} />}
          <ThemedText style={[{ color: getTextColor(), fontWeight: '600' }, textStyle]}>
            {title}
          </ThemedText>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    minWidth: 80,
  },
  sm: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    minHeight: 32,
  },
  md: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    minHeight: 40,
  },
  lg: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    minHeight: 48,
  },
});
