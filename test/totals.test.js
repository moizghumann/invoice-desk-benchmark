import { test } from 'node:test';
import assert from 'node:assert/strict';
import { outstandingCents } from '../totals.js';
test('empty list is zero', () => assert.equal(outstandingCents([]), 0));
test('open balances add in integer cents', () => assert.equal(outstandingCents([{status:'open',cents:1010},{status:'open',cents:20}]),1030));
test('paid invoices do not contribute to outstanding balance', () => {
  assert.equal(outstandingCents([{status:'open',cents:1010},{status:'paid',cents:9000},{status:'open',cents:20}]), 1030);
  assert.equal(outstandingCents([{status:'paid',cents:9000}]), 0);
});
test('balance uses the full invoice list regardless of the displayed table filter', () => {
  const invoices = [{status:'open',cents:12010},{status:'open',cents:4020},{status:'paid',cents:8000}];
  const displayed = invoices.filter(invoice => invoice.status === 'paid');
  assert.equal(displayed.length, 1);
  assert.equal(outstandingCents(invoices), 16030);
});
