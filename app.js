import { invoices } from './invoices.js';
import { outstandingCents } from './totals.js';
const money = cents => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
document.querySelector('#total').textContent = money(outstandingCents(invoices));
const rows = document.querySelector('#rows');
for (const invoice of invoices) {
  const row = rows.insertRow();
  for (const value of [invoice.id, invoice.customer, invoice.due, invoice.status, money(invoice.cents)]) row.insertCell().textContent = value;
}
