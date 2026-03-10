import type { Account } from './types';

export const accounts: Account[] = [
  {
    id: 'club-lloyds',
    name: 'Club Lloyds',
    type: 'current',
    sortCode: '30-90-53',
    accountNumber: '13559160',
    balance: 3328.07,
    overdraftLimit: 250.0,
  },
  {
    id: 'joint',
    name: 'Joint',
    type: 'joint',
    sortCode: '30-90-53',
    accountNumber: '19322960',
    balance: 0.0,
  },
  {
    id: 'platinum-mastercard',
    name: 'Lloyds Bank Platinum MasterCard',
    type: 'credit_card',
    cardNumber: '**** **** **** 1931',
    balance: 5709.46,
  },
];

export function getAccountById(id: string): Account | undefined {
  return accounts.find((account) => account.id === id);
}
