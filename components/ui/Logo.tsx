import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Image } from 'expo-image';
import React from 'react';
import { ImageStyle, StyleProp } from 'react-native';

export type LogoProps = {
  size?: number;
  style?: StyleProp<ImageStyle>;
};

export function Logo({ size = 100, style }: LogoProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const tint = Colors[colorScheme].accent;

  return (
    <Image
      source={require('@/assets/images/Logo.jpeg')}
      style={[
        { width: size, height: size, borderRadius: size / 8 },
        style,
      ]}
      contentFit="contain"
    />
  );
}
