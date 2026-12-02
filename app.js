import { invoices, TODAY } from './invoices.js';
import { outstandingCents } from './totals.js';
const money = cents => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
document.querySelector('#total').textContent = money(outstandingCents(invoices));
const rows = document.querySelector('#rows');
const filter = document.querySelector('#invoice-filter');
const filterStatus = document.querySelector('#filter-status');

function renderInvoices() {
  const visibleInvoices = filter.value === 'overdue'
    ? invoices.filter(invoice => invoice.status !== 'paid' && invoice.due < TODAY)
    : invoices;

  rows.replaceChildren();
  for (const invoice of visibleInvoices) {
    const row = rows.insertRow();
    for (const value of [invoice.id, invoice.customer, invoice.due, invoice.status, money(invoice.cents)]) row.insertCell().textContent = value;
  }
}

filter.addEventListener('change', () => {
  renderInvoices();
  filterStatus.textContent = filter.value === 'overdue' && rows.rows.length === 0
    ? 'No overdue invoices. Select All to show every invoice.'
    : `Showing ${rows.rows.length} of ${invoices.length} invoices`;
});
renderInvoices();
