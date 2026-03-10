import { useRef, useState, useCallback } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme,
  useWindowDimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';

import { ThemedView } from '@/components';
import { Colors, Fonts } from '@/modules/core/theme';

import { SummaryTab, EverydayTab, SavingsTab } from './tabs';

const TABS = ['Summary', 'Everyday', 'Save & Invest', 'Borrow'] as const;

export function HomeScreen() {
  const scrollViewRef = useRef<ScrollView>(null);
  const [activeTab, setActiveTab] = useState(0);
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const { width } = useWindowDimensions();

  const handleScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const offsetX = event.nativeEvent.contentOffset.x;
      const newIndex = Math.round(offsetX / width);
      if (newIndex !== activeTab && newIndex >= 0 && newIndex < TABS.length) {
        setActiveTab(newIndex);
      }
    },
    [activeTab, width]
  );

  const handleTabPress = useCallback(
    (index: number) => {
      scrollViewRef.current?.scrollTo({ x: index * width, animated: true });
      setActiveTab(index);
    },
    [width]
  );

  return (
    <ThemedView style={styles.container}>
      <View style={styles.tabBarContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabBar}
        >
          {TABS.map((tab, index) => {
            const isActive = activeTab === index;
            return (
              <Pressable
                key={tab}
                style={[
                  styles.tab,
                  {
                    backgroundColor: isActive
                      ? colorScheme === 'dark'
                        ? '#FFFFFF'
                        : '#000000'
                      : 'transparent',
                    borderColor: colorScheme === 'dark' ? '#333333' : '#E0E0E0',
                  },
                ]}
                onPress={() => handleTabPress(index)}
              >
                <Text
                  style={[
                    styles.tabText,
                    {
                      fontFamily: Fonts.rounded,
                      color: isActive
                        ? colorScheme === 'dark'
                          ? '#000000'
                          : '#FFFFFF'
                        : colors.text,
                    },
                  ]}
                >
                  {tab}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={styles.pager}
        contentContainerStyle={styles.pagerContent}
      >
        <View style={[styles.page, { width }]}>
          <SummaryTab />
        </View>
        <View style={[styles.page, { width }]}>
          <EverydayTab />
        </View>
        <View style={[styles.page, { width }]}>
          <SavingsTab />
        </View>
        <View style={[styles.page, { width }]}>
          <View />
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tabBarContainer: {
    paddingVertical: 12,
  },
  tabBar: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 8,
  },
  tab: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 1,
  },
  tabText: {
    fontSize: 15,
    fontWeight: '500',
  },
  pager: {
    flex: 1,
  },
  pagerContent: {
    flexGrow: 1,
  },
  page: {
    flex: 1,
  },
});
