import React, { ReactNode } from 'react';
import { Platform, View, ViewStyle, StyleSheet } from 'react-native';
import { BlurView, BlurTint } from 'expo-blur';

interface BlurContainerProps {
  intensity?: number;
  tint?: BlurTint;
  style?: ViewStyle;
  children: ReactNode;
}

/**
 * Cross-platform blur container that uses expo-blur on native
 * and CSS backdrop-filter on web.
 */
export function BlurContainer({
  intensity = 80,
  tint = 'dark',
  style,
  children,
}: BlurContainerProps) {
  if (Platform.OS === 'web') {
    // Web fallback using CSS backdrop-filter
    const blurAmount = Math.round(intensity / 10);
    const backgroundColor =
      tint === 'dark' || tint === 'systemMaterialDark'
        ? 'rgba(30, 30, 30, 0.7)'
        : tint === 'light' || tint === 'systemMaterialLight'
          ? 'rgba(255, 255, 255, 0.7)'
          : 'rgba(128, 128, 128, 0.7)';

    return (
      <View
        style={[
          style,
          {
            backgroundColor,
            // @ts-expect-error - Web-only CSS properties
            backdropFilter: `blur(${blurAmount}px)`,
            WebkitBackdropFilter: `blur(${blurAmount}px)`,
          },
        ]}
      >
        {children}
      </View>
    );
  }

  return (
    <BlurView intensity={intensity} tint={tint} style={style}>
      {children}
    </BlurView>
  );
}
