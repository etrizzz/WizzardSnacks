export function formatEuroCents(cents: number): string {
  const euros = cents / 100;
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
  }).format(euros);
}

export function formatPercent(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}
