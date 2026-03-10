import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Platform, Dimensions, ImageSourcePropType } from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
  runOnJS,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Gesture, GestureDetector, MouseButton } from 'react-native-gesture-handler';
import * as Haptics from 'expo-haptics';
import { BlurContainer } from '@/components/ui/BlurContainer';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const NOTIFICATION_WIDTH = SCREEN_WIDTH - 16;

// iOS-like spring config
const SPRING_CONFIG = {
  damping: 20,
  stiffness: 300,
  mass: 0.8,
};

export interface NotificationBannerProps {
  appIcon?: ImageSourcePropType;
  appIconColor?: string;
  appName: string;
  title: string;
  body: string;
  timestamp?: string;
  onTap: () => void;
  onDismiss?: () => void;
  autoHideDelay?: number;
  visible: boolean;
}

export function NotificationBanner({
  appIcon,
  appIconColor = '#007AFF',
  appName,
  title,
  body,
  timestamp = 'now',
  onTap,
  onDismiss,
  autoHideDelay = 5000,
  visible,
}: NotificationBannerProps) {
  const insets = useSafeAreaInsets();
  const translateY = useSharedValue(-200);
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0);

  // Handle visibility changes
  useEffect(() => {
    if (visible) {
      // Slide in
      opacity.value = withTiming(1, { duration: 100 });
      translateY.value = withSpring(0, SPRING_CONFIG);

      // Auto-dismiss after delay
      const timeout = setTimeout(() => {
        if (onDismiss) {
          dismiss();
        }
      }, autoHideDelay);

      return () => clearTimeout(timeout);
    } else {
      translateY.value = withSpring(-200, SPRING_CONFIG);
      opacity.value = withDelay(200, withTiming(0, { duration: 100 }));
    }
  }, [visible]);

  const dismiss = () => {
    translateY.value = withSpring(-200, SPRING_CONFIG);
    opacity.value = withDelay(200, withTiming(0, { duration: 100 }));
    if (onDismiss) {
      runOnJS(onDismiss)();
    }
  };

  const handleTap = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onTap();
  };

  // Pan gesture for swipe-up dismiss
  // .mouseButton(MouseButton.LEFT) enables left mouse button for web dragging
  const panGesture = Gesture.Pan()
    .mouseButton(MouseButton.LEFT)
    .onUpdate((event) => {
      // Only allow upward movement
      if (event.translationY < 0) {
        translateY.value = event.translationY;
      }
    })
    .onEnd((event) => {
      // If swiped up more than 50pt, dismiss
      if (event.translationY < -50) {
        translateY.value = withSpring(-200, SPRING_CONFIG);
        opacity.value = withDelay(200, withTiming(0, { duration: 100 }));
        if (onDismiss) {
          runOnJS(onDismiss)();
        }
      } else {
        // Snap back
        translateY.value = withSpring(0, SPRING_CONFIG);
      }
    });

  // Tap gesture - works with mouse clicks on web
  const tapGesture = Gesture.Tap()
    .onBegin(() => {
      scale.value = withTiming(0.98, { duration: 100, easing: Easing.out(Easing.ease) });
    })
    .onFinalize(() => {
      scale.value = withSpring(1, SPRING_CONFIG);
    })
    .onEnd(() => {
      runOnJS(handleTap)();
    });

  // Combine gestures - use Simultaneous so tap doesn't block pan initiation
  // Race means first gesture to activate wins
  const composedGesture = Gesture.Race(tapGesture, panGesture);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <GestureDetector gesture={composedGesture}>
      <Animated.View
        style={[
          styles.container,
          { top: insets.top + 8 },
          animatedStyle,
        ]}
      >
        <BlurContainer intensity={80} tint="systemMaterialDark" style={styles.blurContainer}>
          <View style={styles.content}>
            {/* App Icon */}
            {appIcon ? (
              <Image source={appIcon} style={styles.appIcon} contentFit="cover" />
            ) : (
              <View style={[styles.appIcon, styles.appIconPlaceholder, { backgroundColor: appIconColor }]}>
                <Text style={styles.appIconLetter}>{appName.charAt(0).toUpperCase()}</Text>
              </View>
            )}

            {/* Text Content */}
            <View style={styles.textContainer}>
              {/* Header row */}
              <View style={styles.headerRow}>
                <Text style={styles.appName}>{appName}</Text>
                <Text style={styles.timestamp}>{timestamp}</Text>
              </View>

              {/* Title */}
              <Text style={styles.title} numberOfLines={1}>
                {title}
              </Text>

              {/* Body */}
              <Text style={styles.body} numberOfLines={2}>
                {body}
              </Text>
            </View>
          </View>
        </BlurContainer>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 8,
    right: 8,
    zIndex: 1000,
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    cursor: Platform.OS === 'web' ? 'pointer' : undefined,
    userSelect: Platform.OS === 'web' ? 'none' : undefined,
  },
  blurContainer: {
    borderRadius: 24,
    overflow: 'hidden',
  },
  content: {
    flexDirection: 'row',
    padding: 14,
    backgroundColor: 'rgba(30, 30, 30, 0.4)',
  },
  appIcon: {
    width: 38,
    height: 38,
    borderRadius: 8,
    marginRight: 12,
  },
  appIconPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  appIconLetter: {
    fontSize: 20,
    fontWeight: '600',
    color: 'white',
  },
  textContainer: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  appName: {
    fontSize: 13,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.6)',
  },
  timestamp: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.4)',
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: 'white',
    marginBottom: 2,
  },
  body: {
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 20,
  },
});
