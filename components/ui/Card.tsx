
import { StyleSheet, View, ViewProps } from 'react-native';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Colors } from '@/constants/theme';

export type CardProps = ViewProps & {
  variant?: 'default' | 'outlined' | 'elevated';
};

export function Card({ style, variant = 'default', ...otherProps }: CardProps) {
  const backgroundColor = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  
  return (
    <View 
      style={[
        styles.card, 
        { backgroundColor },
        variant === 'outlined' && { borderWidth: 1, borderColor },
        variant === 'elevated' && styles.elevated,
        style
      ]} 
      {...otherProps} 
    />
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    overflow: 'hidden',
  },
  elevated: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});
