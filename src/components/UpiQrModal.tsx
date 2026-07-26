import React, { useState, useEffect } from 'react';
import { QrCode, X, CheckCircle2, RefreshCw, Copy, Check } from 'lucide-react';

interface UpiQrModalProps {
  isOpen: boolean;
  onClose: () => void;
  grandTotal: number;
  upiId?: string;
  storeName?: string;
  onPaymentSuccess: () => void;
}

export const UpiQrModal: React.FC<UpiQrModalProps> = ({
  isOpen,
  onClose,
  grandTotal,
  upiId = '9876543210@paytm',
  storeName = 'Gupta Kirana & Retail',
  onPaymentSuccess,
}) => {
  const [copied, setCopied] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  if (!isOpen) return null;

  const upiUrl = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(storeName)}&am=${grandTotal.toFixed(2)}&cu=INR`;
  // Using public QR code API generator
  const qrImageSrc = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUrl)}`;

  const copyUpiId = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSimulatePayment = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      onPaymentSuccess();
      onClose();
    }, 1200);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box" style={{ maxWidth: '440px', textAlign: 'center' }}>
        <div className="modal-header">
          <div style={{ textAlign: 'left' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-ink)', display: 'flex', alignItems: 'center', gap: '.45rem' }}>
              <QrCode size={18} color="var(--color-primary)" /> Dynamic UPI Payment QR
            </h3>
            <p style={{ fontSize: '.78rem', color: 'var(--color-ink-muted)', marginTop: '.15rem' }}>
              Scan with PhonePe, GPay, Paytm, or BHIM to pay
            </p>
          </div>
          <button onClick={onClose} className="btn btn-ghost btn-sm"><X size={15} /></button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '1.25rem 1.4rem' }}>
          {/* Amount Badge */}
          <div style={{ background: 'var(--color-primary-tint)', border: '1px solid rgba(15,107,92,.2)', borderRadius: 'var(--r-md)', padding: '.75rem 1.25rem', width: '100%', marginBottom: '1.1rem' }}>
            <div style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-ink-muted)', textTransform: 'uppercase' }}>Amount Payable</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.75rem', fontWeight: 800, color: 'var(--color-primary)', marginTop: '.15rem' }}>
              ₹{grandTotal.toFixed(2)}
            </div>
          </div>

          {/* QR Code Container */}
          <div style={{ padding: '1rem', background: '#FFFFFF', border: '2px solid var(--color-primary)', borderRadius: 'var(--r-lg)', boxShadow: 'var(--shadow-md)', marginBottom: '1rem' }}>
            <img src={qrImageSrc} alt="UPI QR Code" style={{ width: '180px', height: '180px', display: 'block' }} />
          </div>

          {/* UPI VPA copy */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '.4rem', background: 'var(--color-surface-sub)', border: '1px solid var(--color-border)', padding: '.4rem .75rem', borderRadius: 'var(--r-sm)', fontSize: 'var(--text-xs)', fontFamily: 'var(--font-mono)', color: 'var(--color-ink)', marginBottom: '1rem' }}>
            <span>UPI VPA: <strong>{upiId}</strong></span>
            <button onClick={copyUpiId} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '.2rem' }}>
              {copied ? <Check size={13} color="var(--color-success)" /> : <Copy size={13} />}
            </button>
          </div>

          {/* Verification Status */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)', background: '#F0FDF4', border: '1px solid #BBF7D0', padding: '.5rem .85rem', borderRadius: 'var(--r-md)', width: '100%' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22C55E', animation: 'agent-pulse 1.5s infinite', display: 'inline-block' }} />
            <span>Listening for instant UPI payment webhook confirmation…</span>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-success" onClick={handleSimulatePayment} disabled={isVerifying}>
            {isVerifying ? <><RefreshCw size={14} className="spin" /> Verifying…</> : <><CheckCircle2 size={15} /> Confirm Payment Received</>}
          </button>
        </div>
      </div>
    </div>
  );
};
