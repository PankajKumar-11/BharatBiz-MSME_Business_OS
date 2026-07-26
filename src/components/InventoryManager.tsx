import React, { useState, useMemo } from 'react';
import { Package, AlertTriangle, Send, CheckCircle2, RefreshCw, Sparkles, PackagePlus, Search, Filter } from 'lucide-react';
import { SAMPLE_PURCHASE_ORDERS } from '../services/gstAgent';
import { SupplierPurchaseOrder } from '../types/bharat';
import { InventoryItem } from '../data/inventoryData';

interface InventoryManagerProps {
  catalogItems: InventoryItem[];
  onOpenAddItemModal: () => void;
}

export const InventoryManager: React.FC<InventoryManagerProps> = ({ catalogItems, onOpenAddItemModal }) => {
  const [orders] = useState<SupplierPurchaseOrder[]>(SAMPLE_PURCHASE_ORDERS);
  const [isRunning, setIsRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [search, setSearch] = useState('');
  const [showLowStockOnly, setShowLowStockOnly] = useState(false);

  const filteredItems = useMemo(() => {
    return catalogItems.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
                            item.hsnCode.includes(search) ||
                            (item.hindiName && item.hindiName.includes(search));
      const matchesLowStock = showLowStockOnly ? item.isLowStock : true;
      return matchesSearch && matchesLowStock;
    });
  }, [catalogItems, search, showLowStockOnly]);

  const runAgent = () => {
    setIsRunning(true);
    setTimeout(() => { setIsRunning(false); setDone(true); setTimeout(() => setDone(false), 4500); }, 1400);
  };

  return (
    <div className="layout-two-col">

      {/* Stock Table */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div className="card-header" style={{ flexDirection: 'column', alignItems: 'stretch', gap: '.65rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '.4rem' }}>
            <div>
              <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '.4rem' }}>
                <Package size={16} color="var(--color-primary)" /> Stock Inventory & Reorder
              </div>
              <div className="card-subtitle">AI monitors stock levels and triggers auto-purchase orders when below threshold</div>
            </div>
            <div style={{ display: 'flex', gap: '.4rem', alignItems: 'center' }}>
              <button className="btn btn-ghost btn-sm" onClick={onOpenAddItemModal}>
                <PackagePlus size={13} /> Add Product
              </button>
              <button className="btn btn-primary btn-sm" onClick={runAgent} disabled={isRunning}>
                {isRunning
                  ? <><RefreshCw size={12} className="spin" /> Scanning…</>
                  : <><Sparkles size={12} /> Run AI Reorder Agent</>}
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', flex: 1, minWidth: '150px' }}>
              <Search size={13} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-ink-dim)' }} />
              <input
                className="input"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search inventory by item or HSN…"
                style={{ paddingLeft: '2rem', width: '100%' }}
              />
            </div>
            <button
              onClick={() => setShowLowStockOnly(!showLowStockOnly)}
              style={{
                padding: '.38rem .7rem',
                borderRadius: 'var(--r-sm)',
                fontSize: 'var(--text-xs)',
                fontWeight: 600,
                border: `1px solid ${showLowStockOnly ? 'var(--color-danger)' : 'var(--color-border)'}`,
                background: showLowStockOnly ? 'var(--color-danger-tint)' : 'transparent',
                color: showLowStockOnly ? 'var(--color-danger)' : 'var(--color-ink-muted)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '.3rem',
                whiteSpace: 'nowrap',
              }}
            >
              <Filter size={11} /> Low Stock Only
            </button>
          </div>
        </div>

        {done && (
          <div className="fade-in" style={{ margin: '.65rem 1.15rem 0', padding: '.55rem .85rem', background: 'var(--color-success-tint)', border: '1px solid rgba(62,139,92,.25)', borderRadius: 'var(--r-md)', display: 'flex', alignItems: 'center', gap: '.45rem', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-success)' }}>
            <CheckCircle2 size={14} /> AI Agent generated 3 supplier purchase orders and dispatched via WhatsApp!
          </div>
        )}

        <div style={{ flex: 1, overflowY: 'auto', padding: '.9rem 1.15rem' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Item Name</th>
                <th>HSN</th>
                <th style={{ textAlign: 'right' }}>Price</th>
                <th>Stock</th>
                <th style={{ textAlign: 'right' }}>Min Required</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((item) => (
                <tr key={item.id}>
                  <td style={{ fontWeight: 600 }}>{item.name}</td>
                  <td className="mono"><span className="badge badge-gray">{item.hsnCode}</span></td>
                  <td className="right" style={{ color: 'var(--color-success)', fontWeight: 700 }}>₹{item.price}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem' }}>
                      <span style={{ fontWeight: 700, fontFamily: 'var(--font-mono)', color: item.isLowStock ? 'var(--color-danger)' : 'var(--color-ink)' }}>
                        {item.stockQty}
                      </span>
                      <div className="progress-track" style={{ width: '52px' }}>
                        <div className="progress-fill" style={{
                          width: `${Math.min(100, (item.stockQty / (item.minStock * 3)) * 100)}%`,
                          background: item.isLowStock ? 'var(--color-danger)' : 'var(--color-success)',
                        }} />
                      </div>
                    </div>
                  </td>
                  <td className="right" style={{ color: 'var(--color-ink-muted)', fontFamily: 'var(--font-mono)' }}>{item.minStock} units</td>
                  <td>
                    {item.isLowStock
                      ? <span className="badge badge-danger"><AlertTriangle size={10} /> LOW STOCK</span>
                      : <span className="badge badge-success"><CheckCircle2 size={10} /> IN STOCK</span>
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Purchase Orders */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div className="card-header">
          <div>
            <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '.4rem' }}>
              <Send size={15} color="var(--color-primary)" /> Purchase Orders
            </div>
            <div className="card-subtitle">AI-generated supplier reorder dispatches</div>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '.9rem', display: 'flex', flexDirection: 'column', gap: '.6rem' }}>
          {orders.map(po => (
            <div key={po.id} style={{ background: 'var(--color-primary-tint)', border: '1px solid rgba(15,107,92,.2)', borderRadius: 'var(--r-md)', padding: '.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '.35rem' }}>
                <span style={{ fontWeight: 700, color: 'var(--color-primary)', fontSize: 'var(--text-sm)' }}>{po.supplierName}</span>
                <span className="badge badge-primary">{po.status}</span>
              </div>
              <div style={{ fontWeight: 600, color: 'var(--color-ink)', fontSize: 'var(--text-sm)', marginBottom: '.3rem' }}>
                {po.itemNeeded}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)' }}>
                <span style={{ color: 'var(--color-ink-muted)' }}>Qty: <strong style={{ fontFamily: 'var(--font-mono)' }}>{po.reorderQty} units</strong></span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--color-success)' }}>₹{po.estimatedCost.toLocaleString('en-IN')}</span>
              </div>
            </div>
          ))}

          <div style={{ padding: '.75rem', background: 'var(--color-danger-tint)', border: '1px solid rgba(212,87,63,.2)', borderRadius: 'var(--r-md)', fontSize: 'var(--text-xs)' }}>
            <div style={{ fontWeight: 700, color: 'var(--color-danger)', marginBottom: '.28rem' }}>⚠ Critical Reorder Alert</div>
            <div style={{ color: 'var(--color-ink-muted)' }}>3 items (Aashirvaad Atta, Fortune Oil, Amul Butter) are below threshold. AI Agent has automatically generated purchase orders and dispatched them via WhatsApp.</div>
          </div>
        </div>
      </div>
    </div>
  );
};
