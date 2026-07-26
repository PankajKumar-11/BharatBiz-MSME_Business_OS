import React from 'react';
import { HelpCircle, X, Mic, Camera, ShieldCheck, Phone, Keyboard, CheckCircle2 } from 'lucide-react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box" style={{ maxWidth: '580px' }}>
        <div className="modal-header">
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-ink)', display: 'flex', alignItems: 'center', gap: '.45rem' }}>
              <HelpCircle size={18} color="var(--color-primary)" /> BharatBiz User Guide & Agent Cheat Sheet
            </h3>
            <p style={{ fontSize: '.78rem', color: 'var(--color-ink-muted)', marginTop: '.15rem' }}>
              Quick tips, voice billing examples, and support helpline
            </p>
          </div>
          <button onClick={onClose} className="btn btn-ghost btn-sm"><X size={15} /></button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '420px', overflowY: 'auto' }}>

          {/* Voice Billing Tips */}
          <div style={{ background: 'var(--color-primary-tint)', border: '1px solid rgba(15,107,92,.15)', padding: '.85rem', borderRadius: 'var(--r-md)' }}>
            <div style={{ fontWeight: 700, color: 'var(--color-primary)', fontSize: 'var(--text-sm)', display: 'flex', alignItems: 'center', gap: '.4rem', marginBottom: '.35rem' }}>
              <Mic size={15} /> Voice Billing Examples (हिंदी / English)
            </div>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)', lineHeight: 1.6 }}>
              Tap <strong>"आवाज़ से बिल बनाएं"</strong> and speak naturally:<br />
              • <em>"दो पैकेट आटा और तीन Tata नमक जोड़ो"</em><br />
              • <em>"Add 2 Fortune Oil and 1 Surf Excel"</em><br />
              AI automatically matches items, quantities, and applies HSN tax slabs.
            </div>
          </div>

          {/* Vision OCR Tips */}
          <div style={{ background: 'var(--color-surface-sub)', border: '1px solid var(--color-border)', padding: '.85rem', borderRadius: 'var(--r-md)' }}>
            <div style={{ fontWeight: 700, color: 'var(--color-ink)', fontSize: 'var(--text-sm)', display: 'flex', alignItems: 'center', gap: '.4rem', marginBottom: '.35rem' }}>
              <Camera size={15} color="var(--color-primary)" /> Visual Receipt Photo Scanner
            </div>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)', lineHeight: 1.6 }}>
              Click <strong>"Scan Receipt Photo"</strong> to upload handwritten or printed bills from suppliers. AI extracts items, rates, and GST breakdown directly into your current bill.
            </div>
          </div>

          {/* Keyboard Shortcuts */}
          <div style={{ border: '1px solid var(--color-border)', padding: '.85rem', borderRadius: 'var(--r-md)' }}>
            <div style={{ fontWeight: 700, color: 'var(--color-ink)', fontSize: 'var(--text-sm)', display: 'flex', alignItems: 'center', gap: '.4rem', marginBottom: '.5rem' }}>
              <Keyboard size={15} color="var(--color-primary)" /> Counter POS Keyboard Shortcuts
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '.5rem', fontSize: 'var(--text-xs)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '.35rem .5rem', background: 'var(--color-surface-sub)', borderRadius: 'var(--r-sm)' }}>
                <span>Quick Search</span>
                <strong style={{ fontFamily: 'var(--font-mono)' }}>Click Search Input</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '.35rem .5rem', background: 'var(--color-surface-sub)', borderRadius: 'var(--r-sm)' }}>
                <span>Print & Save</span>
                <strong style={{ fontFamily: 'var(--font-mono)' }}>Click Print Button</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '.35rem .5rem', background: 'var(--color-surface-sub)', borderRadius: 'var(--r-sm)' }}>
                <span>Show UPI QR</span>
                <strong style={{ fontFamily: 'var(--font-mono)' }}>Click QR Button</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '.35rem .5rem', background: 'var(--color-surface-sub)', borderRadius: 'var(--r-sm)' }}>
                <span>Send WhatsApp</span>
                <strong style={{ fontFamily: 'var(--font-mono)' }}>Click WhatsApp Bill</strong>
              </div>
            </div>
          </div>

          {/* Helpline */}
          <div style={{ padding: '.75rem', background: 'var(--color-success-tint)', border: '1px solid rgba(62,139,92,.2)', borderRadius: 'var(--r-md)', display: 'flex', alignItems: 'center', gap: '.6rem' }}>
            <Phone size={18} color="var(--color-success)" />
            <div>
              <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--color-success)' }}>24/7 MSME Merchant Helpline</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)' }}>Toll-Free: 1800-BHARAT-BIZ (1800-242-7282)</div>
            </div>
          </div>

        </div>

        <div className="modal-footer">
          <button className="btn btn-primary" onClick={onClose}>Got it, Close</button>
        </div>
      </div>
    </div>
  );
};
