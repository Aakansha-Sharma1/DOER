
import { StyleSheet, TextInput, TextInputProps, View, Text } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export type InputProps = TextInputProps & {
  label?: string;
  error?: string;
  autoCorrectionHint?: boolean;
};

export function Input({ 
  label, 
  error, 
  autoCorrectionHint = false,
  style, 
  ...otherProps 
}: InputProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  return (
    <View style={styles.container}>
      {label && <ThemedText style={styles.label}>{label}</ThemedText>}
      <View style={[styles.inputContainer, { borderColor: error ? theme.error : theme.border, backgroundColor: theme.background }]}>
        <TextInput
          style={[styles.input, { color: theme.text }, style]}
          placeholderTextColor={theme.textSecondary}
          {...otherProps}
        />
        {autoCorrectionHint && (
          <View style={styles.autoCorrectBadge}>
             <Text style={{fontSize: 10, color: theme.accent}}>AI Auto-Correct</Text>
          </View>
        )}
      </View>
      {error && <ThemedText style={{ color: theme.error, fontSize: 12, marginTop: 4 }}>{error}</ThemedText>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    marginBottom: 6,
    fontSize: 14,
    fontWeight: '500',
  },
  inputContainer: {
    borderWidth: 1,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  input: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 16,
  },
  autoCorrectBadge: {
    marginLeft: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
    backgroundColor: 'rgba(107, 159, 62, 0.1)',
    borderRadius: 4,
  },
});
