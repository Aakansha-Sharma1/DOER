
// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolWeight } from 'expo-symbols';
import { OpaqueColorValue, type StyleProp, type TextStyle } from 'react-native';

// Explicitly define the mapping type to allow any string as key for flexibility during dev, 
// though strictly it should be SF Symbol names.
const MAPPING = {
  // Existing
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.right': 'chevron-right',
  
  // New for DOER
  'checkmark.circle.fill': 'check-circle',
  'checkmark.circle': 'check-circle',
  'bolt.fill': 'flash-on',
  'clock.fill': 'access-time',
  'person.2.fill': 'people',
  'person.fill': 'person',
  'lock.fill': 'lock',
  'envelope.fill': 'email',
  'doc.text.fill': 'description',
  'calendar': 'calendar-today',
  'bell.fill': 'notifications',
  'gear': 'settings',
  'plus': 'add',
  'exclamationmark.circle.fill': 'error',
  'exclamationmark.triangle.fill': 'warning',
  'info.circle.fill': 'info',
  'arrow.right.circle.fill': 'arrow-forward',
  'xmark.circle.fill': 'close',
  'slash.circle': 'block',
  'chevron.left': 'chevron-left',
  'circle': 'radio-button-unchecked',
  'paperclip': 'attach-file',
} as const;

export type IconSymbolName = keyof typeof MAPPING;

/**
 * An icon component that uses native SF Symbols on iOS, and Material Icons on Android and web.
 * This ensures a consistent look across platforms, and optimal resource usage.
 * Icon `name`s are based on SF Symbols and require manual mapping to Material Icons.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}
