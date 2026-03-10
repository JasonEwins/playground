export type PaymentType = 'credit' | 'debit'

export type PaymentMethod =
  | 'card'
  | 'direct_debit'
  | 'bank_transfer'

export type TransactionStatus =
  | 'completed'
  | 'pending'
  | 'declined'

export type FilterType = 'in' | 'out'

export interface Transaction {
  id: string
  date: string
  merchant: string
  amount: number
  paymentType: PaymentType
  paymentMethod: PaymentMethod
  paymentStatus: TransactionStatus
}

export interface TransactionListItemProps {
  transaction: Transaction
  balance?: string
  onPress?: (transaction: Transaction) => void
}

export interface TransactionListProps {
  transactions: Transaction[]
  startingBalance?: number
  activeFilter: FilterType | null
  onFilterChange: (filter: FilterType | null) => void
  onDownload?: () => void
  onSearch?: () => void
  onTransactionPress?: (transaction: Transaction) => void
}
