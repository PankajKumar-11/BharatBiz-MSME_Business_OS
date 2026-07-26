export interface CartItem {
  id: string;
  name: string;
  hindiName?: string;
  category: string;
  qty: number;
  unit: string;
  price: number;
  gstRate: number; // 0, 5, 12, 18, 28
  hsnCode: string;
  stockQty: number;
}

export interface GstSummary {
  subtotal: number;
  cgst: number; // Central GST (subtotal * rate / 200)
  sgst: number; // State GST (subtotal * rate / 200)
  igst: number;
  totalTax: number;
  grandTotal: number;
}

export interface VisualOcrResult {
  storeName: string;
  scannedItems: CartItem[];
  confidenceScore: number;
  rawText: string;
}

export interface VoiceCommandResult {
  transcript: string;
  detectedLanguage: 'HI' | 'EN';
  matchedItems: CartItem[];
  intent: 'ADD_TO_CART' | 'SEARCH_CATALOG' | 'GENERATE_BILL' | 'CHECK_STOCK';
}

export interface GstAuditIssue {
  id: string;
  invoiceId: string;
  timestamp: string;
  issueType: 'MISSING_GSTIN' | 'TAX_RATE_MISMATCH' | 'HSN_INVALID' | 'RECONCILIATION_FLAG';
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  description: string;
  agentCorrection: string;
  status: 'PENDING' | 'RESOLVED_BY_AGENT';
}

export interface SupplierPurchaseOrder {
  id: string;
  supplierName: string;
  itemNeeded: string;
  currentStock: number;
  reorderQty: number;
  estimatedCost: number;
  status: 'AGENT_DISPATCHED' | 'CONFIRMED';
}
