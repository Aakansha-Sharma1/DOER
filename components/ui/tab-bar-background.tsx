
import { View } from 'react-native';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function TabBarBackground() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: useThemeColor({}, 'background'),
      }}
    />
  );
}

export function useBottomTabOverflow() {
  return 0;
}
