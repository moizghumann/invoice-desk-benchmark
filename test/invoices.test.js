import { test } from 'node:test';
import assert from 'node:assert/strict';
import { invoices, isOverdue } from '../invoices.js';

test('overdue includes only unpaid invoices due before today', () => {
  assert.deepEqual(invoices.filter(isOverdue).map(invoice => invoice.id), ['INV-001']);
});
