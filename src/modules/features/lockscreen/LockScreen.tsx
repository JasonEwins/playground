import { CommonActions, useNavigation } from '@react-navigation/native'
import { Image } from 'expo-image'
import { LinearGradient } from 'expo-linear-gradient'
import React, { useCallback, useEffect, useState } from 'react'
import { Dimensions, ImageSourcePropType, StyleSheet, View } from 'react-native'
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import {
  DateTimeWidget,
  HomeIndicator,
  NotificationBanner,
  QuickActions,
  StatusBar,
} from './components'

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window')

export interface LockScreenProps {
  notificationDelay?: number
  notification?: {
    appIcon?: ImageSourcePropType
    appIconColor?: string
    appName: string
    title: string
    body: string
  }
}

export function LockScreen({
  notificationDelay = 2500,
  notification = {
    appName: 'ABC Bank',
    title: 'Unathorised Overdraft',
    body: 'You have a new notification. Tap to view more details.',
  },
}: LockScreenProps) {
  const navigation = useNavigation()
  const insets = useSafeAreaInsets()
  const [showNotification, setShowNotification] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)

  // Transition overlay animation
  const overlayOpacity = useSharedValue(0)

  // Show notification after delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNotification(true)
    }, notificationDelay)

    return () => clearTimeout(timer)
  }, [notificationDelay])

  const handleDismiss = useCallback(() => {
    setShowNotification(false)
  }, [])

  const navigateToApp = useCallback(() => {
    // Navigate to homepage
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'MainTabs' }],
      })
    )
  }, [navigation])

  const handleNotificationTap = useCallback(() => {
    if (isTransitioning) return
    setIsTransitioning(true)

    // Hide notification
    setShowNotification(false)

    // Fade to black
    overlayOpacity.value = withTiming(1, {
      duration: 200,
      easing: Easing.out(Easing.ease),
    })

    // After black screen, navigate
    setTimeout(() => {
      navigateToApp()
    }, 250)
  }, [isTransitioning, navigateToApp])

  const overlayStyle = useAnimatedStyle(() => ({
    opacity: overlayOpacity.value,
  }))

  return (
    <View style={styles.container}>
      {/* Background wallpaper */}
      <Image
        source={require('@/assets/images/homebg.png')}
        style={styles.backgroundImage}
        contentFit='cover'
      />

      {/* Subtle dark overlay for better text legibility */}
      <LinearGradient
        colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.1)', 'rgba(0,0,0,0.3)']}
        locations={[0, 0.5, 1]}
        style={styles.gradient}
      />

      {/* Status bar */}
      <StatusBar />

      {/* Date and time widget */}
      <View style={{ marginTop: insets.top + 20 }}>
        <DateTimeWidget />
      </View>

      {/* Notification Banner */}
      <NotificationBanner
        appIcon={notification.appIcon}
        appIconColor={notification.appIconColor}
        appName={notification.appName}
        title={notification.title}
        body={notification.body}
        visible={showNotification}
        onTap={handleNotificationTap}
        onDismiss={handleDismiss}
        autoHideDelay={5000}
      />

      {/* Bottom area with quick actions and home indicator */}
      <View
        style={[styles.bottomContainer, { paddingBottom: insets.bottom || 20 }]}
      >
        <QuickActions />
        <View style={styles.homeIndicatorContainer}>
          <HomeIndicator />
        </View>
      </View>

      {/* Transition overlay (black screen for app launch effect) */}
      <Animated.View
        style={[styles.transitionOverlay, overlayStyle]}
        pointerEvents='none'
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  backgroundImage: {
    position: 'absolute',
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  gradient: {
    position: 'absolute',
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingTop: 20,
  },
  homeIndicatorContainer: {
    marginTop: 20,
  },
  transitionOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000',
  },
})
