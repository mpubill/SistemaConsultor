// src/features/reports/utils/reportFormatters.ts

export function formatNumber(value?: number | string) {
  const number = Number(value);

  if (!Number.isFinite(number)) {
    return '—';
  }

  return new Intl.NumberFormat('en-US').format(number);
}

export function formatCurrency(value?: number | string) {
  const number = Number(value);

  if (!Number.isFinite(number)) {
    return '—';
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(number);
}
