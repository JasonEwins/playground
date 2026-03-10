export type AccountType = 'current' | 'joint' | 'credit_card';

export interface Account {
  id: string;
  name: string;
  type: AccountType;
  sortCode?: string;
  accountNumber?: string;
  cardNumber?: string;
  balance: number;
  overdraftLimit?: number;
}
