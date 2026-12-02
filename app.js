import { invoices, TODAY } from './invoices.js';
import { outstandingCents } from './totals.js';
const money = cents => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
document.querySelector('#total').textContent = money(outstandingCents(invoices));
const rows = document.querySelector('#rows');
const results = document.querySelector('#invoice-results');
const filterButtons = document.querySelectorAll('#invoice-filters button');

function renderInvoices(overdueOnly) {
  const visibleInvoices = overdueOnly
    ? invoices.filter(invoice => invoice.status !== 'paid' && invoice.due < TODAY)
    : invoices;

  rows.replaceChildren();
  for (const invoice of visibleInvoices) {
    const row = rows.insertRow();
    for (const value of [invoice.id, invoice.customer, invoice.due, invoice.status, money(invoice.cents)]) row.insertCell().textContent = value;
  }

  const count = visibleInvoices.length;
  if (count === 0) {
    results.textContent = overdueOnly ? 'No overdue invoices' : 'No invoices';
  } else {
    results.textContent = count === 1 ? '1 invoice shown' : `${count} invoices shown`;
  }
}

for (const button of filterButtons) {
  button.addEventListener('click', () => {
    for (const filterButton of filterButtons) {
      filterButton.setAttribute('aria-pressed', filterButton === button);
    }
    renderInvoices(button.value === 'overdue');
  });
}

renderInvoices(false);
