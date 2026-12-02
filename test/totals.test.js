import { test } from 'node:test';
import assert from 'node:assert/strict';
import { outstandingCents } from '../totals.js';
test('empty list is zero', () => assert.equal(outstandingCents([]), 0));
test('open balances add in integer cents', () => assert.equal(outstandingCents([{status:'open',cents:1010},{status:'open',cents:20}]),1030));

test('mixed invoices total only the open balances in integer cents', () => {
  const invoices = [
    { status: 'open', cents: 10 },
    { status: 'paid', cents: 8000 },
    { status: 'open', cents: 20 },
  ];

  assert.equal(outstandingCents(invoices), 30);
});

test('all-paid invoices have zero outstanding balance', () => {
  const invoices = [
    { status: 'paid', cents: 8000 },
    { status: 'paid', cents: 1010 },
  ];

  assert.equal(outstandingCents(invoices), 0);
});
