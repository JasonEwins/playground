import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet, View, Dimensions, Animated } from 'react-native';

export interface TabItem {
  key: string
  label: string
}

export interface TransactionTabsProps {
  items: TabItem[]
  value: string
  onTabChange: (key: string) => void
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const TransactionTabs: React.FC<TransactionTabsProps> = ({
  items,
  value,
  onTabChange,
}) => {
  const scrollViewRef = useRef<ScrollView>(null);
  const [tabLayouts, setTabLayouts] = useState<{ [key: string]: { x: number; width: number } }>({});
  const [containerWidth, setContainerWidth] = useState(SCREEN_WIDTH);
  const [scrollOffset, setScrollOffset] = useState(0);
  const indicatorPosition = useRef(new Animated.Value(0)).current;
  const indicatorWidth = useRef(new Animated.Value(60)).current;

  // Center the active tab when it changes or layouts are ready
  useEffect(() => {
    if (scrollViewRef.current && tabLayouts[value]) {
      const { x, width } = tabLayouts[value];
      const centerPosition = x - (containerWidth / 2) + (width / 2);
      scrollViewRef.current.scrollTo({ x: Math.max(0, centerPosition), animated: true });
    }
  }, [value, tabLayouts, containerWidth]);

  // Update indicator position when active tab or scroll changes
  useEffect(() => {
    if (tabLayouts[value]) {
      const { x, width } = tabLayouts[value];
      // Calculate the position relative to the viewport (accounting for scroll)
      const indicatorX = x - scrollOffset;

      indicatorPosition.setValue(indicatorX);
      indicatorWidth.setValue(width);
    }
    // indicatorPosition and indicatorWidth are refs and don't need to be in deps
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, tabLayouts, scrollOffset]);

  const handleLayout = (key: string, event: any) => {
    const { x, width } = event.nativeEvent.layout;
    setTabLayouts(prev => ({
      ...prev,
      [key]: { x, width }
    }));
  };

  const handleScroll = (event: any) => {
    setScrollOffset(event.nativeEvent.contentOffset.x);
  };

  return (
    <View
      style={styles.container}
      onLayout={(event) => setContainerWidth(event.nativeEvent.layout.width)}
    >
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {items.map((item) => (
          <TouchableOpacity
            key={item.key}
            style={[
              styles.tab,
              value === item.key && styles.activeTab,
            ]}
            onPress={() => onTabChange(item.key)}
            onLayout={(event) => handleLayout(item.key, event)}
          >
            <Text
              style={[
                styles.tabText,
                value === item.key && styles.activeTabText,
              ]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      {/* Active tab indicator line */}
      <View style={styles.indicatorContainer}>
        <Animated.View
          style={[
            styles.indicator,
            {
              left: indicatorPosition,
              width: indicatorWidth,
            },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F5F5F5',
  },
  scrollContent: {
    paddingLeft: 16,
    paddingRight: SCREEN_WIDTH / 2 - 40, // Add padding to right so "All" can center with only November visible on left
    gap: 8,
  },
  tab: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: 'transparent',
  },
  tabText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '400',
  },
  activeTabText: {
    color: '#000',
    fontWeight: '600',
  },
  indicatorContainer: {
    height: 3,
    backgroundColor: '#E0E0E0',
    marginTop: 8,
    position: 'relative',
  },
  indicator: {
    position: 'absolute',
    height: 3,
    backgroundColor: '#000',
  },
});
