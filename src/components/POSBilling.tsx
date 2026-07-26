import React, { useState, useMemo } from 'react';
import { Search, Plus, Trash2, MessageSquare, CheckCircle2, ShoppingCart, Printer, AlertTriangle, PackagePlus, QrCode, History } from 'lucide-react';
import { CartItem } from '../types/bharat';
import { calculateGstBreakdown } from '../services/gstAgent';
import { InventoryItem } from '../data/inventoryData';
import { UpiQrModal } from './UpiQrModal';
import { PrintReceiptModal } from './PrintReceiptModal';
import { CompletedBillRecord } from './RecentBillsModal';
import confetti from 'canvas-confetti';

interface POSBillingProps {
  language: 'HI' | 'EN';
  catalogItems: InventoryItem[];
  cartItems: CartItem[];
  onUpdateQty: (id: string, newQty: number) => void;
  onRemoveItem: (id: string) => void;
  onAddItem: (item: CartItem) => void;
  onClearCart: () => void;
  onOpenAddItemModal: () => void;
  onOpenHistoryModal: () => void;
  onRecordCompletedBill: (bill: CompletedBillRecord) => void;
  recentBillsCount: number;
}

const CATEGORIES = ['All', 'Groceries', 'Oils', 'Dairy', 'Beverages', 'Detergents', 'Snacks', 'Personal Care', 'Spices & Condiments'];

/* GST badge — danger for high slabs, gray for exempt, primary for standard */
const gstBadge = (rate: number) => {
  if (rate === 0)  return 'badge-gray';
  if (rate >= 18)  return 'badge-danger';
  return 'badge-primary';
};

export const POSBilling: React.FC<POSBillingProps> = ({
  language,
  catalogItems,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onAddItem,
  onClearCart,
  onOpenAddItemModal,
  onOpenHistoryModal,
  onRecordCompletedBill,
  recentBillsCount,
}) => {
  const [search,        setSearch]        = useState('');
  const [activeCat,     setActiveCat]     = useState('All');
  const [phone,         setPhone]         = useState('9876543210');
  const [payment,       setPayment]       = useState<'UPI' | 'CASH' | 'UDHAAR'>('UPI');
  const [sentMsg,       setSentMsg]       = useState<string | null>(null);
  const [isUpiQrOpen,   setIsUpiQrOpen]   = useState(false);
  const [isPrintOpen,   setIsPrintOpen]   = useState(false);
  const [currentInvoice, setCurrentInvoice] = useState('INV-2026-0842');

  const filtered = useMemo(() =>
    catalogItems.filter(i =>
      (activeCat === 'All' || i.category === activeCat) &&
      (i.name.toLowerCase().includes(search.toLowerCase()) ||
       (i.hindiName && i.hindiName.includes(search)))
    ), [search, activeCat, catalogItems]);

  const subtotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
  const gst = calculateGstBreakdown(subtotal, cartItems);
  const t = (en: string, hi: string) => language === 'HI' ? hi : en;

  // Complete sale helper & history recorder
  const recordCurrentBillHistory = (paymentModeUsed: 'UPI' | 'CASH' | 'UDHAAR') => {
    const newRecord: CompletedBillRecord = {
      id: `bill-${Date.now()}`,
      invoiceNo: currentInvoice,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      items: [...cartItems],
      grandTotal: gst.grandTotal,
      paymentMode: paymentModeUsed,
      phone: phone || '9876543210',
    };
    onRecordCompletedBill(newRecord);
    // Generate next invoice number
    const invNum = parseInt(currentInvoice.split('-')[2], 10) + 1;
    setCurrentInvoice(`INV-2026-0${invNum}`);
  };

  // Option 1: Complete Quick Sale (Opens Thermal Receipt Preview)
  const openThermalPrintModal = () => {
    if (!cartItems.length) return;
    setIsPrintOpen(true);
  };

  const handleConfirmThermalPrintComplete = () => {
    recordCurrentBillHistory(payment);
    confetti({ particleCount: 60, spread: 55, origin: { y: .65 } });
    setSentMsg(t('Sale recorded & tax invoice printed! 🧾', 'बिक्री पूरी हुई और रसीद प्रिंट हो गई! 🧾'));
    setTimeout(() => {
      onClearCart();
      setSentMsg(null);
    }, 2500);
  };

  // Option 2: Send WhatsApp Bill
  const sendWhatsAppBill = () => {
    if (!cartItems.length) return;

    const lines = cartItems.map(i =>
      `  ${language === 'HI' && i.hindiName ? i.hindiName : i.name} ×${i.qty} — ₹${(i.price * i.qty).toFixed(0)}`
    ).join('\n');

    const msg =
`🧾 *GST Invoice — Gupta Kirana & Retail*
GSTIN: 27AAACG1234F1Z8
${currentInvoice} | ${new Date().toLocaleDateString('en-IN')}
─────────────────────
${lines}
─────────────────────
Subtotal : ₹${subtotal.toFixed(2)}
CGST 9%  : ₹${gst.cgst.toFixed(2)}
SGST 9%  : ₹${gst.sgst.toFixed(2)}
*Grand Total: ₹${gst.grandTotal.toFixed(2)}*
─────────────────────
Payment  : ${payment}
UPI      : 9876543210@paytm

धन्यवाद! 🙏 BharatBiz POS`;

    const waUrl = `https://wa.me/91${phone}?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, '_blank');

    recordCurrentBillHistory(payment);
    confetti({ particleCount: 70, spread: 60, origin: { y: .65 } });
    setSentMsg(t(`GST Invoice sent to WhatsApp +91-${phone}!`, `व्हाट्सएप +91-${phone} पर बिल भेजा गया!`));
    setTimeout(() => {
      onClearCart();
      setSentMsg(null);
    }, 3000);
  };

  const handleUpiSuccess = () => {
    recordCurrentBillHistory('UPI');
    confetti({ particleCount: 80, spread: 65, origin: { y: .65 } });
    setSentMsg(t('UPI Payment Verified! Invoice recorded ✓', 'UPI भुगतान सत्यापित! बिल बन गया ✓'));
    setTimeout(() => {
      onClearCart();
      setSentMsg(null);
    }, 3000);
  };

  return (
    <div className="layout-pos-grid">

      {/* ── Catalog ── */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div className="card-header">
          <div>
            <div className="card-title">{t('Item Catalog', 'सामान कैटलॉग')}</div>
            <div className="card-subtitle">{t('Click any item to add it to the current bill', 'सामान पर क्लिक करके बिल में जोड़ें')}</div>
          </div>
          <div style={{ display: 'flex', gap: '.4rem', alignItems: 'center' }}>
            <button className="btn btn-ghost btn-sm" onClick={onOpenHistoryModal} style={{ fontSize: 'var(--text-xs)' }}>
              <History size={13} color="var(--color-primary)" /> {t('Sales History', 'हालिया बिल')} ({recentBillsCount})
            </button>
            <button className="btn btn-primary btn-sm" onClick={onOpenAddItemModal} style={{ fontSize: 'var(--text-xs)' }}>
              <PackagePlus size={13} /> {t('Add Product', 'नया सामान')}
            </button>
            <div style={{ position: 'relative', width: '160px' }}>
              <Search size={13} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-ink-dim)' }} />
              <input className="input" value={search} onChange={e => setSearch(e.target.value)}
                placeholder={t('Search…', 'खोजें…')} style={{ paddingLeft: '2rem' }} />
            </div>
          </div>
        </div>

        {/* Category chips */}
        <div style={{ padding: '.55rem 1.15rem', display: 'flex', gap: '.35rem', flexWrap: 'wrap', borderBottom: '1px solid var(--color-border)' }}>
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setActiveCat(cat)} style={{
              padding: '.22rem .65rem', borderRadius: 'var(--r-full)', fontSize: 'var(--text-xs)',
              fontWeight: 600, cursor: 'pointer', transition: 'all .13s',
              border: `1px solid ${activeCat === cat ? 'var(--color-primary)' : 'var(--color-border)'}`,
              background: activeCat === cat ? 'var(--color-primary-tint)' : 'transparent',
              color: activeCat === cat ? 'var(--color-primary)' : 'var(--color-ink-muted)',
            }}>
              {cat}
            </button>
          ))}
        </div>

        {/* Item grid */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 1.15rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(168px, 1fr))', gap: '.7rem' }}>
            {filtered.map(item => {
              const inCart = cartItems.find(c => c.name === item.name || c.id === item.id);
              const cartQty = inCart ? inCart.qty : 0;
              const isMaxStockReached = cartQty >= item.stockQty;

              return (
                <button key={item.id}
                  onClick={() => onAddItem(item)}
                  disabled={isMaxStockReached}
                  onMouseEnter={e => {
                    if (!isMaxStockReached) {
                      (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-border-focus)';
                      (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-md)';
                    }
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'transparent';
                    (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                  }}
                  style={{
                    background: isMaxStockReached ? 'var(--color-surface-sub)' : 'var(--color-surface)',
                    border: '1px solid transparent',
                    borderRadius: 'var(--r-md)',
                    padding: '.8rem',
                    cursor: isMaxStockReached ? 'not-allowed' : 'pointer',
                    textAlign: 'left',
                    transition: 'all .13s',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '.45rem',
                    boxShadow: 'var(--shadow-card)',
                    opacity: isMaxStockReached ? 0.65 : 1,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <span className={`badge ${gstBadge(item.gstRate)}`}>GST {item.gstRate}%</span>
                    <span style={{ fontSize: 'var(--text-xs)', fontWeight: item.stockQty < 5 ? 700 : 400, color: item.stockQty < 5 ? 'var(--color-danger)' : 'var(--color-ink-dim)' }}>
                      {item.stockQty} left
                    </span>
                  </div>
                  <div>
                    <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-ink)', lineHeight: 1.35 }}>
                      {language === 'HI' && item.hindiName ? item.hindiName : item.name}
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-ink-dim)', marginTop: '.15rem' }}>HSN {item.hsnCode}</div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: 'var(--color-primary)' }}>₹{item.price}</span>
                    {isMaxStockReached ? (
                      <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--color-danger)', display: 'flex', alignItems: 'center', gap: '.2rem' }}>
                        <AlertTriangle size={10} /> Max Stock
                      </span>
                    ) : (
                      <span style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-ink-muted)', display: 'flex', alignItems: 'center', gap: '.2rem' }}><Plus size={11} />{t('Add', 'जोड़ें')}</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Bill ── */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div className="card-header">
          <div>
            <div className="card-title">{t('Current Bill', 'चालू बिल')}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-ink-dim)', marginTop: '.1rem' }}>{currentInvoice}</div>
          </div>
          <div style={{ display: 'flex', gap: '.35rem', alignItems: 'center' }}>
            {cartItems.length > 0 && (
              <button className="btn btn-ghost btn-sm" onClick={() => setIsUpiQrOpen(true)} title="Show Dynamic UPI QR Code">
                <QrCode size={13} color="var(--color-primary)" /> QR
              </button>
            )}
            {cartItems.length > 0 && (
              <button className="btn btn-danger btn-sm" onClick={onClearCart}><Trash2 size={12} /> {t('Clear', 'साफ')}</button>
            )}
          </div>
        </div>

        {sentMsg && (
          <div className="fade-in" style={{ margin: '.65rem .9rem 0', padding: '.55rem .8rem', background: 'var(--color-success-tint)', border: '1px solid rgba(62,139,92,.25)', borderRadius: 'var(--r-md)', display: 'flex', alignItems: 'center', gap: '.45rem', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-success)' }}>
            <CheckCircle2 size={14} /> {sentMsg}
          </div>
        )}

        {/* Cart items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '.65rem .9rem', display: 'flex', flexDirection: 'column', gap: '.4rem' }}>
          {cartItems.length === 0 ? (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--color-ink-dim)', textAlign: 'center', padding: '2rem 1rem' }}>
              <ShoppingCart size={34} style={{ marginBottom: '.65rem', opacity: .35 }} />
              <div style={{ fontSize: 'var(--text-sm)', fontWeight: 500 }}>{t('Cart is empty', 'कार्ट खाली है')}</div>
              <div style={{ fontSize: 'var(--text-xs)', marginTop: '.3rem' }}>{t('Add items from the catalog', 'कैटलॉग से सामान जोड़ें')}</div>
            </div>
          ) : cartItems.map(item => {
            const isAtStockLimit = item.qty >= item.stockQty;

            return (
              <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '.55rem', padding: '.55rem .7rem', background: 'var(--color-surface-sub)', border: '1px solid var(--color-border)', borderRadius: 'var(--r-sm)' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {language === 'HI' && item.hindiName ? item.hindiName : item.name}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)' }}>
                    ₹{item.price} × {item.qty} · GST {item.gstRate}%
                    {isAtStockLimit && <span style={{ color: 'var(--color-danger)', marginLeft: '.4rem', fontWeight: 700 }}>(Max stock: {item.stockQty})</span>}
                  </div>
                </div>
                <div className="qty-stepper">
                  <button onClick={() => onUpdateQty(item.id, item.qty - 1)}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => onUpdateQty(item.id, item.qty + 1)} disabled={isAtStockLimit} style={{ opacity: isAtStockLimit ? 0.35 : 1, cursor: isAtStockLimit ? 'not-allowed' : 'pointer' }}>+</button>
                </div>
                <div style={{ textAlign: 'right', minWidth: '52px' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--color-ink)' }}>₹{(item.price * item.qty).toFixed(0)}</div>
                  <button onClick={() => onRemoveItem(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-ink-dim)', padding: '.1rem' }}>
                    <Trash2 size={11} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Totals footer */}
        <div style={{ borderTop: '1px solid var(--color-border)', padding: '.8rem .9rem', background: 'var(--color-surface-sub)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '.28rem', fontSize: 'var(--text-xs)', marginBottom: '.6rem' }}>
            {[
              { label: t('Subtotal', 'उप-कुल'),    val: `₹${subtotal.toFixed(2)}` },
              { label: 'CGST (9%)',                  val: `₹${gst.cgst.toFixed(2)}` },
              { label: 'SGST (9%)',                  val: `₹${gst.sgst.toFixed(2)}` },
            ].map(r => (
              <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-ink-muted)' }}>
                <span>{r.label}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{r.val}</span>
              </div>
            ))}
            <div className="divider" />
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: 700, color: 'var(--color-ink)' }}>{t('Grand Total', 'कुल देय राशि')}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--color-success)' }}>₹{gst.grandTotal.toFixed(2)}</span>
            </div>
          </div>

          <label style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-ink-muted)', display: 'block', marginBottom: '.3rem' }}>
            {t('WhatsApp No. (Optional for digital bill)', 'व्हाट्सएप नंबर (वैकल्पिक)')}
          </label>
          <input className="input" value={phone} onChange={e => setPhone(e.target.value)} style={{ marginBottom: '.55rem', fontFamily: 'var(--font-mono)' }} placeholder="9876543210" />

          {/* Payment mode */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '.35rem', marginBottom: '.65rem' }}>
            {(['UPI', 'CASH', 'UDHAAR'] as const).map(m => (
              <button
                key={m}
                onClick={() => {
                  setPayment(m);
                  if (m === 'UPI' && cartItems.length > 0) {
                    setIsUpiQrOpen(true);
                  }
                }}
                style={{
                  padding: '.38rem', border: `1px solid ${payment === m ? 'var(--color-primary)' : 'var(--color-border)'}`,
                  background: payment === m ? 'var(--color-primary-tint)' : 'var(--color-surface)',
                  color: payment === m ? 'var(--color-primary)' : 'var(--color-ink-muted)',
                  borderRadius: 'var(--r-sm)', fontSize: 'var(--text-xs)', fontWeight: 700, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '.25rem'
                }}
              >
                {m === 'UPI' && <QrCode size={11} />}
                {m}
              </button>
            ))}
          </div>

          {/* Dual Checkout Options */}
          <div style={{ display: 'flex', gap: '.4rem' }}>
            {/* Standard Quick Checkout */}
            <button className="btn btn-primary" onClick={openThermalPrintModal} disabled={!cartItems.length} style={{ flex: 1, justifyContent: 'center' }}>
              <Printer size={15} /> {t('Print & Save', 'प्रिंट & सेव')}
            </button>
            {/* WhatsApp Digital Bill */}
            <button className="btn btn-success" onClick={sendWhatsAppBill} disabled={!cartItems.length} style={{ flex: 1, justifyContent: 'center' }}>
              <MessageSquare size={15} /> {t('WhatsApp Bill', 'व्हाट्सएप बिल')}
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      <UpiQrModal
        isOpen={isUpiQrOpen}
        onClose={() => setIsUpiQrOpen(false)}
        grandTotal={gst.grandTotal}
        onPaymentSuccess={handleUpiSuccess}
      />

      <PrintReceiptModal
        isOpen={isPrintOpen}
        onClose={() => setIsPrintOpen(false)}
        invoiceId={currentInvoice}
        cartItems={cartItems}
        paymentMode={payment}
        phone={phone}
        onConfirmComplete={handleConfirmThermalPrintComplete}
      />
    </div>
  );
};
