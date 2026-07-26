import React from 'react';
import { Printer, X, CheckCircle2, MessageSquare } from 'lucide-react';
import { CartItem } from '../types/bharat';
import { calculateGstBreakdown } from '../services/gstAgent';

interface PrintReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  invoiceId: string;
  cartItems: CartItem[];
  paymentMode: string;
  phone?: string;
  onConfirmComplete: () => void;
}

export const PrintReceiptModal: React.FC<PrintReceiptModalProps> = ({
  isOpen,
  onClose,
  invoiceId,
  cartItems,
  paymentMode,
  phone = '9876543210',
  onConfirmComplete,
}) => {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
  const gst = calculateGstBreakdown(subtotal, cartItems);

  const handleTriggerPrint = () => {
    window.print();
    onConfirmComplete();
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box" style={{ maxWidth: '480px' }}>
        <div className="modal-header">
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-ink)', display: 'flex', alignItems: 'center', gap: '.45rem' }}>
              <Printer size={18} color="var(--color-primary)" /> Tax Invoice Thermal Preview
            </h3>
            <p style={{ fontSize: '.78rem', color: 'var(--color-ink-muted)', marginTop: '.15rem' }}>
              Standard 80mm GST Tax Invoice for Customer & Store Copy
            </p>
          </div>
          <button onClick={onClose} className="btn btn-ghost btn-sm"><X size={15} /></button>
        </div>

        <div className="modal-body" style={{ background: '#FAF9F5', padding: '1rem 1.25rem' }}>
          {/* Thermal Receipt Paper Effect */}
          <div style={{ background: '#FFFFFF', border: '1px solid #E5E7EB', padding: '1.25rem 1rem', borderRadius: '4px', fontFamily: 'var(--font-mono)', fontSize: '.78rem', color: '#111827', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '.85rem' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 800 }}>GUPTA KIRANA & RETAIL</div>
              <div style={{ fontSize: '.7rem', color: '#4B5563' }}>Main Market Road, Sector 4, Mumbai</div>
              <div style={{ fontSize: '.7rem', fontWeight: 700, color: '#059669', marginTop: '.2rem' }}>GSTIN: 27AAACG1234F1Z8</div>
              <div style={{ borderBottom: '1px dashed #9CA3AF', margin: '.6rem 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.7rem', color: '#4B5563' }}>
                <span>Invoice #: <strong>{invoiceId}</strong></span>
                <span>Date: {new Date().toLocaleDateString('en-IN')}</span>
              </div>
            </div>

            {/* Items Table */}
            <div style={{ marginBottom: '.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', fontWeight: 700, borderBottom: '1px solid #111827', paddingBottom: '.25rem', marginBottom: '.35rem', fontSize: '.7rem' }}>
                <span>ITEM</span>
                <span style={{ textAlign: 'center' }}>QTY</span>
                <span style={{ textAlign: 'right' }}>RATE</span>
                <span style={{ textAlign: 'right' }}>TOTAL</span>
              </div>
              {cartItems.map((item, idx) => (
                <div key={idx} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '.2rem 0', borderBottom: '1px solid #F3F4F6', fontSize: '.74rem' }}>
                  <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</span>
                  <span style={{ textAlign: 'center' }}>{item.qty}</span>
                  <span style={{ textAlign: 'right' }}>₹{item.price}</span>
                  <span style={{ textAlign: 'right', fontWeight: 700 }}>₹{(item.price * item.qty).toFixed(0)}</span>
                </div>
              ))}
            </div>

            {/* GST Split */}
            <div style={{ borderTop: '1px dashed #9CA3AF', paddingTop: '.5rem', display: 'flex', flexDirection: 'column', gap: '.2rem', fontSize: '.72rem', color: '#374151' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Subtotal (Excl. Tax):</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>CGST (9%):</span>
                <span>₹{gst.cgst.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>SGST (9%):</span>
                <span>₹{gst.sgst.toFixed(2)}</span>
              </div>
              <div style={{ borderTop: '1px solid #111827', margin: '.3rem 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.9rem', fontWeight: 800, color: '#111827' }}>
                <span>GRAND TOTAL:</span>
                <span>₹{gst.grandTotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.7rem', color: '#6B7280', marginTop: '.2rem' }}>
                <span>Payment Mode: <strong>{paymentMode}</strong></span>
                <span>Mobile: <strong>+91-{phone}</strong></span>
              </div>
            </div>

            <div style={{ borderTop: '1px dashed #9CA3AF', margin: '.75rem 0 .5rem', paddingTop: '.4rem', textAlign: 'center', fontSize: '.68rem', color: '#6B7280' }}>
              *** Thank You! Visit Again ***<br />
              Generated via BharatBiz AI OS
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Close</button>
          <button className="btn btn-primary" onClick={handleTriggerPrint}>
            <Printer size={15} /> Print Invoice (80mm Thermal)
          </button>
        </div>
      </div>
    </div>
  );
};
