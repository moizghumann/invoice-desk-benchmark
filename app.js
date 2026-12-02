import { invoices, TODAY } from './invoices.js';
import { outstandingCents } from './totals.js';
const money = cents => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
document.querySelector('#total').textContent = money(outstandingCents(invoices));
const rows = document.querySelector('#rows');
const filters = document.querySelectorAll('.invoice-filters button');
const filterStatus = document.querySelector('#filter-status');

function renderInvoices(visibleInvoices) {
  rows.replaceChildren();
  for (const invoice of visibleInvoices) {
    const row = rows.insertRow();
    for (const value of [invoice.id, invoice.customer, invoice.due, invoice.status, money(invoice.cents)]) row.insertCell().textContent = value;
  }
}

renderInvoices(invoices);
for (const button of filters) {
  button.addEventListener('click', () => {
    const overdueOnly = button.value === 'overdue';
    const visibleInvoices = overdueOnly
      ? invoices.filter(invoice => invoice.status === 'open' && invoice.due < TODAY)
      : invoices;
    for (const filter of filters) filter.setAttribute('aria-pressed', filter === button);
    renderInvoices(visibleInvoices);
    filterStatus.textContent = overdueOnly && visibleInvoices.length === 0 ? 'No overdue invoices.' : '';
  });
}
