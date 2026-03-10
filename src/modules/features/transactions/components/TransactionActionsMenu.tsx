import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

type FilterType = 'in' | 'out';

interface TransactionActionsMenuProps {
  activeFilter: FilterType | null;
  onFilterChange: (filter: FilterType | null) => void;
  onDownload?: () => void;
  onSearch?: () => void;
}

export const TransactionActionsMenu: React.FC<TransactionActionsMenuProps> = ({
  activeFilter,
  onFilterChange,
  onDownload,
  onSearch,
}) => {
  const handleFilterPress = (filter: FilterType) => {
    onFilterChange(activeFilter === filter ? null : filter);
  };

  return (
    <View style={styles.header}>
      <View style={styles.filterButtons}>
        <TouchableOpacity
          style={[
            styles.filterButton,
            activeFilter === 'in' && styles.activeFilterButton,
          ]}
          onPress={() => handleFilterPress('in')}
        >
          <Text
            style={[
              styles.filterButtonText,
              activeFilter === 'in' && styles.activeFilterButtonText,
            ]}
          >
            In
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterButton,
            activeFilter === 'out' && styles.activeFilterButton,
          ]}
          onPress={() => handleFilterPress('out')}
        >
          <Text
            style={[
              styles.filterButtonText,
              activeFilter === 'out' && styles.activeFilterButtonText,
            ]}
          >
            Out
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={onDownload}
        >
          <Text style={styles.actionButtonText}>↓</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={onSearch}
        >
          <Text style={styles.actionButtonText}>⌕</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  filterButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 24,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#000',
    backgroundColor: '#FFF',
  },
  activeFilterButton: {
    backgroundColor: '#000',
  },
  filterButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  activeFilterButtonText: {
    color: '#FFF',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF',
  },
  actionButtonText: {
    fontSize: 20,
    color: '#000',
  },
});
