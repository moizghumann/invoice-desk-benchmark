import { invoices, isOverdue } from './invoices.js';
import { outstandingCents } from './totals.js';
const money = cents => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
document.querySelector('#total').textContent = money(outstandingCents(invoices));
const rows = document.querySelector('#rows');
const filters = document.querySelectorAll('.invoice-filters button');
const results = document.querySelector('#invoice-results');

function renderInvoices(visibleInvoices) {
  rows.replaceChildren();
  for (const invoice of visibleInvoices) {
    const row = rows.insertRow();
    for (const value of [invoice.id, invoice.customer, invoice.due, invoice.status, money(invoice.cents)]) row.insertCell().textContent = value;
  }
}

renderInvoices(invoices);
for (const filter of filters) {
  filter.addEventListener('click', () => {
    for (const button of filters) button.setAttribute('aria-pressed', button === filter);
    const visibleInvoices = filter.value === 'overdue' ? invoices.filter(isOverdue) : invoices;
    renderInvoices(visibleInvoices);

    const count = visibleInvoices.length;
    results.classList.toggle('visually-hidden', count > 0);
    if (count === 0) {
      results.textContent = filter.value === 'overdue' ? 'No overdue invoices.' : 'No invoices.';
    } else {
      results.textContent = count === 1 ? '1 invoice shown.' : `${count} invoices shown.`;
    }
  });
}
