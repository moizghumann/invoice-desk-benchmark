import { test } from 'node:test';
import assert from 'node:assert/strict';
import { outstandingCents } from '../totals.js';
test('empty list is zero', () => assert.equal(outstandingCents([]), 0));
test('open balances add in integer cents', () => assert.equal(outstandingCents([{status:'open',cents:1010},{status:'open',cents:20}]),1030));

test('mixed statuses count only unpaid balances in integer cents', () => {
  assert.equal(outstandingCents([
    { status: 'open', cents: 1010 },
    { status: 'paid', cents: 8000 },
    { status: 'open', cents: 21 },
  ]), 1031);
});

test('all paid invoices leave zero outstanding', () => {
  assert.equal(outstandingCents([
    { status: 'paid', cents: 8000 },
    { status: 'paid', cents: 21 },
  ]), 0);
});
