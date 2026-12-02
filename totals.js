export function outstandingCents(invoices) {
  return invoices.reduce((sum, invoice) => sum + (invoice.status === 'paid' ? 0 : invoice.cents), 0);
}
