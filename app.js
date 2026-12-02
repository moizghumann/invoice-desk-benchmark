import { invoices, TODAY } from './invoices.js';
import { visibleInvoices } from './filters.js';
import { outstandingCents } from './totals.js';
const money = cents => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
document.querySelector('#total').textContent = money(outstandingCents(invoices));
const rows = document.querySelector('#rows');
const buttons = document.querySelectorAll('[data-filter]');
function render(filter) {
  rows.replaceChildren();
  for (const invoice of visibleInvoices(invoices, filter, TODAY)) {
    const row = rows.insertRow();
    for (const value of [invoice.id, invoice.customer, invoice.due, invoice.status, money(invoice.cents)]) row.insertCell().textContent = value;
  }
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
}
for (const button of buttons) button.addEventListener('click', () => render(button.dataset.filter));
render('all');
