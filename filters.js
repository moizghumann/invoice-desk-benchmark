export function visibleInvoices(invoices, filter, today) {
  return filter === 'overdue'
    ? invoices.filter(invoice => invoice.status !== 'paid' && invoice.due < today)
    : invoices;
}
