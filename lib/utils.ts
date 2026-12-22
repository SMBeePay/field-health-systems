import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { FieldStatus } from './schemas'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function getStatusColor(status: FieldStatus): string {
  switch (status) {
    case 'excellent':
      return 'text-green-700 bg-green-50 border-green-200'
    case 'good':
      return 'text-teal-700 bg-teal-50 border-teal-200'
    case 'monitor':
      return 'text-amber-700 bg-amber-50 border-amber-200'
    case 'critical':
      return 'text-red-700 bg-red-50 border-red-200'
    default:
      return 'text-gray-700 bg-gray-50 border-gray-200'
  }
}

export function getStatusIcon(status: FieldStatus): string {
  switch (status) {
    case 'excellent':
      return '✓'
    case 'good':
      return '○'
    case 'monitor':
      return '△'
    case 'critical':
      return '✗'
    default:
      return '?'
  }
}

export function parseNumberArray(input: string): number[] {
  return input
    .split(',')
    .map(s => s.trim())
    .filter(s => s.length > 0)
    .map(s => parseFloat(s))
    .filter(n => !isNaN(n))
}

export function calculateAverage(numbers: number[]): number {
  if (numbers.length === 0) return 0
  return numbers.reduce((sum, num) => sum + num, 0) / numbers.length
}
