import { GstAuditIssue, GstSummary, SupplierPurchaseOrder } from '../types/bharat';

export function calculateGstBreakdown(subtotal: number, items: Array<{ price: number; qty: number; gstRate: number }>): GstSummary {
  let totalTax = 0;
  items.forEach(item => {
    totalTax += (item.price * item.qty * item.gstRate) / 100;
  });

  const cgst = totalTax / 2;
  const sgst = totalTax / 2;
  const grandTotal = subtotal + totalTax;

  return {
    subtotal,
    cgst,
    sgst,
    igst: 0,
    totalTax,
    grandTotal
  };
}

export const SAMPLE_GST_ISSUES: GstAuditIssue[] = [
  {
    id: 'gst-101',
    invoiceId: 'INV-2026-0841',
    timestamp: '2 mins ago',
    issueType: 'MISSING_GSTIN',
    severity: 'HIGH',
    description: 'B2B Invoice over ₹50,000 missing buyer GSTIN tax registration number.',
    agentCorrection: 'Agent queried GST portal database and auto-attached verified GSTIN (27AAACG1234F1Z8).',
    status: 'RESOLVED_BY_AGENT'
  },
  {
    id: 'gst-102',
    invoiceId: 'INV-2026-0839',
    timestamp: '15 mins ago',
    issueType: 'TAX_RATE_MISMATCH',
    severity: 'MEDIUM',
    description: 'Detergent item billed at 12% GST instead of mandatory 18% HSN 3402 schedule.',
    agentCorrection: 'Agent recalculated CGST/SGST ledger differential (+₹24.50) and posted adjustment entry.',
    status: 'RESOLVED_BY_AGENT'
  },
  {
    id: 'gst-103',
    invoiceId: 'INV-2026-0812',
    timestamp: '1 hour ago',
    issueType: 'HSN_INVALID',
    severity: 'LOW',
    description: 'Legacy 4-digit HSN code supplied; 6-digit HSN required for B2B e-invoicing.',
    agentCorrection: 'Agent auto-upgraded HSN 1101 to 6-digit schema 1101.00.',
    status: 'RESOLVED_BY_AGENT'
  }
];

export const SAMPLE_PURCHASE_ORDERS: SupplierPurchaseOrder[] = [
  {
    id: 'po-501',
    supplierName: 'Aashirvaad Wholesalers Pvt Ltd',
    itemNeeded: 'Atta 5kg Packs',
    currentStock: 3,
    reorderQty: 50,
    estimatedCost: 10350,
    status: 'AGENT_DISPATCHED'
  },
  {
    id: 'po-502',
    supplierName: 'Fortune Agro Distributors',
    itemNeeded: 'Sunlite Edible Oil 1L',
    currentStock: 2,
    reorderQty: 30,
    estimatedCost: 3915,
    status: 'CONFIRMED'
  }
];
