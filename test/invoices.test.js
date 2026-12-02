import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isOverdue } from '../invoices.js';

test('overdue invoices are unpaid and due before today', () => {
  assert.equal(isOverdue({ due: '2026-12-01', status: 'open' }), true);
  assert.equal(isOverdue({ due: '2026-12-03', status: 'open' }), false);
  assert.equal(isOverdue({ due: '2026-12-10', status: 'open' }), false);
  assert.equal(isOverdue({ due: '2026-11-28', status: 'paid' }), false);
});
