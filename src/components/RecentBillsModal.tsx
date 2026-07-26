import React from 'react';
import { History, X, MessageSquare, Printer, CheckCircle2, Download } from 'lucide-react';
import { CartItem } from '../types/bharat';
import { exportSalesToCsv } from '../utils/exportUtils';

export interface CompletedBillRecord {
  id: string;
  invoiceNo: string;
  timestamp: string;
  items: CartItem[];
  grandTotal: number;
  paymentMode: 'UPI' | 'CASH' | 'UDHAAR';
  phone: string;
}

interface RecentBillsModalProps {
  isOpen: boolean;
  onClose: () => void;
  recentBills: CompletedBillRecord[];
}

export const RecentBillsModal: React.FC<RecentBillsModalProps> = ({
  isOpen,
  onClose,
  recentBills,
}) => {
  if (!isOpen) return null;

  const handleResendWhatsApp = (bill: CompletedBillRecord) => {
    const lines = bill.items.map(i => `  ${i.name} ×${i.qty} — ₹${(i.price * i.qty).toFixed(0)}`).join('\n');
    const msg =
`🧾 *GST Invoice — Gupta Kirana & Retail*
GSTIN: 27AAACG1234F1Z8
${bill.invoiceNo} | ${bill.timestamp}
─────────────────────
${lines}
─────────────────────
*Grand Total: ₹${bill.grandTotal.toFixed(2)}*
Payment Mode: ${bill.paymentMode}

धन्यवाद! 🙏 BharatBiz POS`;

    const url = `https://wa.me/91${bill.phone}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box" style={{ maxWidth: '640px' }}>
        <div className="modal-header">
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-ink)', display: 'flex', alignItems: 'center', gap: '.45rem' }}>
              <History size={18} color="var(--color-primary)" /> Today's Sales History (आज के बिल)
            </h3>
            <p style={{ fontSize: '.78rem', color: 'var(--color-ink-muted)', marginTop: '.15rem' }}>
              All completed bills recorded today with automatic tax reconciliation
            </p>
          </div>
          <div style={{ display: 'flex', gap: '.4rem', alignItems: 'center' }}>
            {recentBills.length > 0 && (
              <button className="btn btn-ghost btn-sm" onClick={() => exportSalesToCsv(recentBills)} style={{ fontSize: 'var(--text-xs)' }}>
                <Download size={13} color="var(--color-primary)" /> Export CSV
              </button>
            )}
            <button onClick={onClose} className="btn btn-ghost btn-sm"><X size={15} /></button>
          </div>
        </div>

        <div className="modal-body" style={{ padding: '1rem 1.25rem', maxHeight: '380px', overflowY: 'auto' }}>
          {recentBills.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2.5rem 1rem', color: 'var(--color-ink-dim)' }}>
              <History size={36} style={{ margin: '0 auto .6rem', opacity: .3 }} />
              <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>No bills generated yet today</div>
              <div style={{ fontSize: 'var(--text-xs)', marginTop: '.2rem' }}>Completed billing transactions will appear here</div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '.6rem' }}>
              {recentBills.map((bill) => (
                <div
                  key={bill.id}
                  style={{
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--r-md)',
                    padding: '.75rem .95rem',
                    background: 'var(--color-surface)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '.45rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 'var(--text-sm)', color: 'var(--color-ink)' }}>
                        {bill.invoiceNo}
                      </span>
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-dim)', fontFamily: 'var(--font-mono)' }}>
                        {bill.timestamp}
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '.4rem' }}>
                      <span className="badge badge-primary">{bill.paymentMode}</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--color-success)' }}>
                        ₹{bill.grandTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>
                      {bill.items.length} items ({bill.items.map(i => i.name).slice(0, 2).join(', ')}{bill.items.length > 2 ? '...' : ''})
                    </span>
                    <span>Customer: <strong>+91-{bill.phone}</strong></span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '.4rem', marginTop: '.2rem' }}>
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => handleResendWhatsApp(bill)}
                      style={{ fontSize: 'var(--text-xs)' }}
                    >
                      <MessageSquare size={12} /> Re-send WhatsApp Bill
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};
