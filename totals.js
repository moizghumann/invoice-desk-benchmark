export function outstandingCents(invoices) {
  return invoices.reduce((sum, invoice) => sum + invoice.cents, 0);
}
