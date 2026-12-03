export const TODAY = '2026-12-03';
export const invoices = [
  { id: 'INV-001', customer: 'North Studio', due: '2026-12-01', status: 'open', cents: 12010 },
  { id: 'INV-002', customer: 'Field Labs', due: '2026-12-03', status: 'open', cents: 4020 },
  { id: 'INV-003', customer: 'Orbit Works', due: '2026-12-10', status: 'open', cents: 1570 },
  { id: 'INV-004', customer: 'Cedar Co', due: '2026-11-28', status: 'paid', cents: 8000 },
];

export function isOverdue(invoice) {
  return invoice.status !== 'paid' && invoice.due < TODAY;
}
