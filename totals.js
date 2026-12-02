export function outstandingCents(invoices) {
  return invoices.reduce(
    (sum, invoice) => invoice.status === 'paid' ? sum : sum + invoice.cents,
    0,
  );
}
