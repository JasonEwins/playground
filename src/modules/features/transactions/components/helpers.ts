import { Transaction } from './types'

export interface TransactionGroup {
  title: string
  total?: string
  isPending?: boolean
  transactions: (Transaction & { balance?: string })[]
}

/**
 * Groups transactions by date sections (Pending, Today, Yesterday, etc.)
 * and calculates running balances
 */
export const groupTransactionsByDate = (
  transactions: Transaction[],
  startingBalance: number = 3282.37
): TransactionGroup[] => {
  const today = new Date('2025-11-28') // Mock current date
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  const groups: TransactionGroup[] = []
  let currentBalance = startingBalance

  // Separate pending transactions
  const pendingTransactions = transactions.filter(t => t.paymentStatus === 'pending')
  const completedTransactions = transactions.filter(t => t.paymentStatus === 'completed')

  // Add pending group if there are pending transactions
  if (pendingTransactions.length > 0) {
    const total = pendingTransactions.reduce((sum, t) => sum + t.amount, 0)
    groups.push({
      title: 'Pending',
      total: `- £${Math.abs(total).toFixed(2)}`,
      isPending: true,
      transactions: pendingTransactions.map(t => ({
        ...t,
        balance: `£${currentBalance.toFixed(2)}`
      }))
    })
  }

  // Group completed transactions by date
  const groupedByDate: { [key: string]: (Transaction & { balance?: string })[] } = {}

  completedTransactions.forEach(transaction => {
    const txnDate = new Date(transaction.date)
    let groupKey = ''

    if (txnDate.toDateString() === today.toDateString()) {
      groupKey = 'Today'
    } else if (txnDate.toDateString() === yesterday.toDateString()) {
      groupKey = 'Yesterday'
    } else {
      groupKey = txnDate.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long' })
    }

    if (!groupedByDate[groupKey]) {
      groupedByDate[groupKey] = []
    }

    // Calculate running balance
    currentBalance += transaction.amount // Add amount (negative for debits, positive for credits)
    groupedByDate[groupKey].push({
      ...transaction,
      balance: `£${currentBalance.toFixed(2)}`
    })
  })

  // Add grouped transactions to groups array
  Object.entries(groupedByDate).forEach(([title, txns]) => {
    groups.push({
      title,
      transactions: txns
    })
  })

  return groups
}
