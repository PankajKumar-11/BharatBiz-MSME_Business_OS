import React, { useState } from 'react';
import { Settings, X, CheckCircle2, Store } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  storeName: string;
  gstin: string;
  phone: string;
  upiId: string;
  onSaveSettings: (settings: { storeName: string; gstin: string; phone: string; upiId: string }) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  storeName: initialStoreName,
  gstin: initialGstin,
  phone: initialPhone,
  upiId: initialUpiId,
  onSaveSettings,
}) => {
  const [storeName, setStoreName] = useState(initialStoreName);
  const [gstin, setGstin] = useState(initialGstin);
  const [phone, setPhone] = useState(initialPhone);
  const [upiId, setUpiId] = useState(initialUpiId);
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings({ storeName, gstin, phone, upiId });
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box" style={{ maxWidth: '500px' }}>
        <div className="modal-header">
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-ink)', display: 'flex', alignItems: 'center', gap: '.45rem' }}>
              <Settings size={18} color="var(--color-primary)" /> Store & Tax Settings (स्टोर सेटिंग्स)
            </h3>
            <p style={{ fontSize: '.78rem', color: 'var(--color-ink-muted)', marginTop: '.15rem' }}>
              Configure store credentials printed on GST tax invoices & WhatsApp bills
            </p>
          </div>
          <button onClick={onClose} className="btn btn-ghost btn-sm"><X size={15} /></button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '.85rem' }}>
            {saved && (
              <div className="fade-in" style={{ padding: '.55rem .8rem', background: 'var(--color-success-tint)', border: '1px solid rgba(62,139,92,.25)', borderRadius: 'var(--r-md)', display: 'flex', alignItems: 'center', gap: '.45rem', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-success)' }}>
                <CheckCircle2 size={14} /> Store Settings saved successfully!
              </div>
            )}

            <div>
              <label style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-ink-muted)', display: 'block', marginBottom: '.25rem' }}>
                Store Name / Firm Name*
              </label>
              <input
                className="input"
                required
                value={storeName}
                onChange={e => setStoreName(e.target.value)}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '.75rem' }}>
              <div>
                <label style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-ink-muted)', display: 'block', marginBottom: '.25rem' }}>
                  GSTIN Number*
                </label>
                <input
                  className="input"
                  required
                  style={{ fontFamily: 'var(--font-mono)' }}
                  value={gstin}
                  onChange={e => setGstin(e.target.value)}
                />
              </div>

              <div>
                <label style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-ink-muted)', display: 'block', marginBottom: '.25rem' }}>
                  Store WhatsApp Phone*
                </label>
                <input
                  className="input"
                  required
                  style={{ fontFamily: 'var(--font-mono)' }}
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-ink-muted)', display: 'block', marginBottom: '.25rem' }}>
                Default Store UPI VPA ID (For Dynamic QR Code)*
              </label>
              <input
                className="input"
                required
                style={{ fontFamily: 'var(--font-mono)' }}
                value={upiId}
                onChange={e => setUpiId(e.target.value)}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">
              <CheckCircle2 size={15} /> Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
