import { test } from 'node:test';
import assert from 'node:assert/strict';
import { invoices, TODAY } from '../invoices.js';
import { visibleInvoices } from '../filters.js';

test('All keeps every invoice in original order', () => {
  assert.deepEqual(visibleInvoices(invoices, 'all', TODAY), invoices);
});

test('Overdue excludes paid, due-today, and future invoices', () => {
  assert.deepEqual(visibleInvoices(invoices, 'overdue', TODAY).map(invoice => invoice.id), ['INV-001']);
});

test('an invoice becomes overdue the following day', () => {
  assert.deepEqual(visibleInvoices(invoices, 'overdue', '2026-12-04').map(invoice => invoice.id), ['INV-001', 'INV-002']);
});
