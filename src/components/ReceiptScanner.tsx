import React, { useState } from 'react';
import { Camera, Upload, RefreshCw, CheckCircle2, X } from 'lucide-react';
import { scanVisualReceipt } from '../services/ocrScanner';
import { CartItem, VisualOcrResult } from '../types/bharat';

interface ReceiptScannerProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyOcrItems: (items: CartItem[]) => void;
}

export const ReceiptScanner: React.FC<ReceiptScannerProps> = ({ isOpen, onClose, onApplyOcrItems }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<VisualOcrResult | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
      setIsScanning(true);
      const result = await scanVisualReceipt(file);
      setScanResult(result);
      setIsScanning(false);
    }
  };

  const handleSampleScan = async () => {
    setImagePreview('https://images.unsplash.com/photo-1556742049-0a6756598c11?w=600&auto=format&fit=crop&q=80');
    setIsScanning(true);
    const result = await scanVisualReceipt('sample');
    setScanResult(result);
    setIsScanning(false);
  };

  const handleConfirmAdd = () => {
    if (scanResult) { onApplyOcrItems(scanResult.scannedItems); onClose(); }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box" style={{ maxWidth: '600px' }}>
        <div className="modal-header">
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '.45rem' }}>
              <Camera size={18} color="var(--brand)" /> Visual Receipt Scanner
            </h3>
            <p style={{ fontSize: '.78rem', color: 'var(--text-muted)', marginTop: '.15rem' }}>
              Upload a photo of any handwritten or printed receipt to extract items & GST rates via AI
            </p>
          </div>
          <button onClick={onClose} className="btn btn-ghost btn-sm"><X size={15} /></button>
        </div>

        <div className="modal-body">
          {/* Drop Zone */}
          <div style={{ border: '2px dashed var(--brand)', borderRadius: 'var(--r-lg)', padding: '1.5rem', textAlign: 'center', background: 'var(--brand-light)', marginBottom: '1rem' }}>
            {imagePreview ? (
              <div>
                <img src={imagePreview} alt="Receipt" style={{ maxHeight: '140px', borderRadius: 'var(--r-md)', objectFit: 'cover', margin: '0 auto .5rem', display: 'block' }} />
                <div style={{ fontSize: '.75rem', color: 'var(--brand-text)', fontWeight: 600 }}>✓ Photo captured for AI parsing</div>
              </div>
            ) : (
              <div>
                <Upload size={30} color="var(--brand)" style={{ margin: '0 auto .6rem', display: 'block' }} />
                <div style={{ fontSize: '.88rem', fontWeight: 600, color: 'var(--text-primary)' }}>Upload or Drag Receipt Photo Here</div>
                <p style={{ fontSize: '.75rem', color: 'var(--text-muted)', margin: '.25rem 0 .85rem' }}>Printed tax invoices, handwritten bills, WhatsApp screenshots</p>
                <div style={{ display: 'flex', gap: '.5rem', justifyContent: 'center' }}>
                  <label className="btn btn-primary btn-sm" style={{ cursor: 'pointer' }}>
                    Choose Photo File
                    <input type="file" accept="image/*" onChange={handleFileUpload} style={{ display: 'none' }} />
                  </label>
                  <button className="btn btn-ghost btn-sm" onClick={handleSampleScan}>Use Sample Receipt</button>
                </div>
              </div>
            )}
          </div>

          {/* Scanning */}
          {isScanning && (
            <div style={{ textAlign: 'center', padding: '.85rem', color: 'var(--brand)' }}>
              <RefreshCw size={22} className="spin" style={{ margin: '0 auto .4rem', display: 'block' }} />
              <div style={{ fontSize: '.84rem', fontWeight: 600 }}>AI Vision Agent extracting items, quantities & GST rates…</div>
            </div>
          )}

          {/* Result */}
          {scanResult && !isScanning && (
            <div>
              <div style={{ background: 'var(--brand-light)', border: '1px solid var(--brand-muted)', padding: '.75rem', borderRadius: 'var(--r-md)', marginBottom: '.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '.3rem' }}>
                  <span style={{ fontSize: '.84rem', fontWeight: 700, color: 'var(--brand-text)' }}>{scanResult.storeName}</span>
                  <span style={{ fontSize: '.75rem', color: 'var(--brand)', fontWeight: 700 }}>Confidence: {scanResult.confidenceScore}%</span>
                </div>
                <div style={{ fontSize: '.78rem', color: 'var(--text-secondary)' }}>
                  Extracted <strong>{scanResult.scannedItems.length} items</strong> with GST rates and HSN codes verified.
                </div>
              </div>
              <div style={{ maxHeight: '150px', overflowY: 'auto', marginBottom: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--r-md)' }}>
                {scanResult.scannedItems.map(item => (
                  <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '.45rem .75rem', borderBottom: '1px solid #f3f4f6', fontSize: '.8rem' }}>
                    <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{item.name} (×{item.qty})</span>
                    <span style={{ fontWeight: 700, color: 'var(--brand)' }}>₹{item.price * item.qty} · GST {item.gstRate}%</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {scanResult && !isScanning && (
          <div className="modal-footer">
            <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" onClick={handleConfirmAdd}>
              <CheckCircle2 size={15} /> Import {scanResult.scannedItems.length} Items to Bill
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
