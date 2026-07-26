import React, { useState } from 'react';
import { PackagePlus, X, CheckCircle2 } from 'lucide-react';
import { InventoryItem } from '../data/inventoryData';

interface AddItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddNewItem: (item: InventoryItem) => void;
}

const CATEGORIES = ['Groceries', 'Oils', 'Dairy', 'Beverages', 'Detergents', 'Snacks', 'Personal Care', 'Spices & Condiments'];
const GST_RATES = [0, 5, 12, 18, 28];

export const AddItemModal: React.FC<AddItemModalProps> = ({ isOpen, onClose, onAddNewItem }) => {
  const [name, setName] = useState('');
  const [hindiName, setHindiName] = useState('');
  const [category, setCategory] = useState('Groceries');
  const [price, setPrice] = useState('100');
  const [gstRate, setGstRate] = useState(5);
  const [hsnCode, setHsnCode] = useState('2106');
  const [stockQty, setStockQty] = useState('25');
  const [minStock, setMinStock] = useState('10');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const parsedPrice = parseFloat(price) || 0;
    const parsedStock = parseInt(stockQty, 10) || 0;
    const parsedMin = parseInt(minStock, 10) || 5;

    const newItem: InventoryItem = {
      id: `cat-new-${Date.now()}`,
      name: name.trim(),
      hindiName: hindiName.trim() || name.trim(),
      category,
      qty: 1,
      unit: 'pack',
      price: parsedPrice,
      gstRate,
      hsnCode: hsnCode.trim() || '9999',
      stockQty: parsedStock,
      minStock: parsedMin,
      isLowStock: parsedStock <= parsedMin,
    };

    onAddNewItem(newItem);
    // Reset form
    setName('');
    setHindiName('');
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box" style={{ maxWidth: '520px' }}>
        <div className="modal-header">
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-ink)', display: 'flex', alignItems: 'center', gap: '.45rem' }}>
              <PackagePlus size={18} color="var(--color-primary)" /> Add New Catalog Product
            </h3>
            <p style={{ fontSize: '.78rem', color: 'var(--color-ink-muted)', marginTop: '.15rem' }}>
              Add a new product to your Kirana store inventory & billing catalog
            </p>
          </div>
          <button onClick={onClose} className="btn btn-ghost btn-sm"><X size={15} /></button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '.85rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '.75rem' }}>
              <div>
                <label style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-ink-muted)', display: 'block', marginBottom: '.25rem' }}>
                  Product Name (English)*
                </label>
                <input
                  className="input"
                  required
                  placeholder="e.g. Everest Turmeric 100g"
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
              </div>

              <div>
                <label style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-ink-muted)', display: 'block', marginBottom: '.25rem' }}>
                  Hindi Name (Optional)
                </label>
                <input
                  className="input"
                  placeholder="e.g. एवेरेस्ट हल्दी 100g"
                  value={hindiName}
                  onChange={e => setHindiName(e.target.value)}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '.75rem' }}>
              <div>
                <label style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-ink-muted)', display: 'block', marginBottom: '.25rem' }}>
                  Category
                </label>
                <select
                  className="input"
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  style={{ cursor: 'pointer' }}
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-ink-muted)', display: 'block', marginBottom: '.25rem' }}>
                  Selling Price (₹)*
                </label>
                <input
                  type="number"
                  className="input"
                  required
                  min="1"
                  style={{ fontFamily: 'var(--font-mono)' }}
                  value={price}
                  onChange={e => setPrice(e.target.value)}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '.65rem' }}>
              <div>
                <label style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-ink-muted)', display: 'block', marginBottom: '.25rem' }}>
                  GST Slab (%)
                </label>
                <select
                  className="input"
                  value={gstRate}
                  onChange={e => setGstRate(Number(e.target.value))}
                  style={{ cursor: 'pointer', fontFamily: 'var(--font-mono)' }}
                >
                  {GST_RATES.map(rate => (
                    <option key={rate} value={rate}>{rate}% GST</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-ink-muted)', display: 'block', marginBottom: '.25rem' }}>
                  HSN Code
                </label>
                <input
                  className="input"
                  style={{ fontFamily: 'var(--font-mono)' }}
                  placeholder="2106"
                  value={hsnCode}
                  onChange={e => setHsnCode(e.target.value)}
                />
              </div>

              <div>
                <label style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-ink-muted)', display: 'block', marginBottom: '.25rem' }}>
                  Stock Qty
                </label>
                <input
                  type="number"
                  className="input"
                  min="1"
                  style={{ fontFamily: 'var(--font-mono)' }}
                  value={stockQty}
                  onChange={e => setStockQty(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">
              <CheckCircle2 size={15} /> Save to Catalog
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
