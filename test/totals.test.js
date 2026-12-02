import { test } from 'node:test';
import assert from 'node:assert/strict';
import { outstandingCents } from '../totals.js';
test('empty list is zero', () => assert.equal(outstandingCents([]), 0));
test('open balances add in integer cents', () => assert.equal(outstandingCents([{status:'open',cents:1010},{status:'open',cents:20}]),1030));

test('paid invoices are excluded from a mixed outstanding balance', () => {
  const invoices = [
    { status: 'open', cents: 101 },
    { status: 'paid', cents: 8000 },
    { status: 'open', cents: 29 },
  ];
  assert.equal(outstandingCents(invoices), 130);
});

test('a paid-only list has zero outstanding balance', () => {
  assert.equal(outstandingCents([{ status: 'paid', cents: 8000 }]), 0);
});
