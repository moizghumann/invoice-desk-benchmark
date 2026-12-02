import { invoices, isOverdue } from './invoices.js';
import { outstandingCents } from './totals.js';
const money = cents => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
document.querySelector('#total').textContent = money(outstandingCents(invoices));
const rows = document.querySelector('#rows');
const filterButtons = document.querySelectorAll('[data-filter]');
function renderRows(filteredInvoices) {
  rows.replaceChildren();
  for (const invoice of filteredInvoices) {
    const row = rows.insertRow();
    for (const value of [invoice.id, invoice.customer, invoice.due, invoice.status, money(invoice.cents)]) row.insertCell().textContent = value;
  }
}
renderRows(invoices);
for (const button of filterButtons) button.addEventListener('click', () => {
  for (const filterButton of filterButtons) filterButton.setAttribute('aria-pressed', String(filterButton === button));
  renderRows(button.dataset.filter === 'overdue' ? invoices.filter(isOverdue) : invoices);
});
