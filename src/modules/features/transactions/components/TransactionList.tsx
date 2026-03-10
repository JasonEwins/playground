import React from 'react'
import { SectionList, StyleSheet, Text, View } from 'react-native'
import { TransactionActionsMenu } from './TransactionActionsMenu'
import { TransactionListItem } from './TransactionListItem'
import { TransactionListProps } from './types'
import { groupTransactionsByDate } from './helpers'

export const TransactionList: React.FC<TransactionListProps> = ({
  transactions,
  startingBalance = 3282.37,
  activeFilter,
  onFilterChange,
  onDownload,
  onSearch,
  onTransactionPress,
}) => {
  // Group transactions by date using helper function
  const groups = groupTransactionsByDate(transactions, startingBalance)

  // Transform groups into sections format for SectionList
  const sections = groups.map((group) => ({
    title: group.title,
    total: group.total,
    isPending: group.isPending,
    data: group.transactions,
  }))

  const renderSectionHeader = ({ section }: any) => (
    <View style={styles.groupHeader}>
      <View style={styles.groupTitleContainer}>
        <Text style={styles.groupTitle}>{section.title}</Text>
        {section.isPending && (
          <View style={styles.infoBadge}>
            <Text style={styles.infoBadgeText}>i</Text>
          </View>
        )}
      </View>
      {section.total && (
        <Text style={styles.groupTotal}>Total: {section.total}</Text>
      )}
    </View>
  )

  const renderItem = ({ item }: any) => (
    <TransactionListItem
      transaction={item}
      balance={item.balance}
      onPress={onTransactionPress}
    />
  )

  return (
    <View style={styles.container}>
      {/* Header with filters and actions */}
      <TransactionActionsMenu
        activeFilter={activeFilter}
        onFilterChange={onFilterChange}
        onDownload={onDownload}
        onSearch={onSearch}
      />

      {/* Transaction sections with sticky headers */}
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderSectionHeader={renderSectionHeader}
        renderItem={renderItem}
        stickySectionHeadersEnabled={true}
        style={styles.sectionList}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  sectionList: {
    flex: 1,
  },
  groupHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#F5F5F5',
  },
  groupTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  groupTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  infoBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFF',
  },
  groupTotal: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
})
