import React, { useState } from 'react';
import { MessageSquare, CheckCircle2, Clock, AlertTriangle, IndianRupee, Download } from 'lucide-react';
import { exportUdhaarToCsv } from '../utils/exportUtils';

interface UdhaarEntry {
  id: string;
  name: string;
  phone: string;
  balance: number;
  lastPurchase: string;
  daysSince: number;
  items: string;
  status: 'overdue' | 'pending' | 'recent';
}

const UDHAAR_DATA: UdhaarEntry[] = [
  { id: 'u1', name: 'Rajesh Sharma',    phone: '9876543210', balance: 1850, lastPurchase: '18 Jul 2026', daysSince: 8,  items: 'Atta ×2, Oil ×1, Salt ×3',    status: 'overdue'  },
  { id: 'u2', name: 'Sunita Devi',      phone: '9812345678', balance: 640,  lastPurchase: '22 Jul 2026', daysSince: 4,  items: 'Milk ×5, Tea ×1',              status: 'pending'  },
  { id: 'u3', name: 'Mohan Lal',        phone: '9988776655', balance: 1200, lastPurchase: '15 Jul 2026', daysSince: 11, items: 'Detergent ×2, Oil ×2',         status: 'overdue'  },
  { id: 'u4', name: 'Priya Verma',      phone: '9765432100', balance: 320,  lastPurchase: '25 Jul 2026', daysSince: 1,  items: 'Salt ×2, Tea ×1',              status: 'recent'   },
  { id: 'u5', name: 'Vikram Singh',     phone: '9123456789', balance: 240,  lastPurchase: '24 Jul 2026', daysSince: 2,  items: 'Atta ×1',                      status: 'recent'   },
];

const STATUS_BADGE: Record<string, string> = {
  overdue: 'badge-danger',
  pending: 'badge-primary',
  recent:  'badge-success',
};
const STATUS_LABEL: Record<string, string> = {
  overdue: 'Overdue',
  pending: 'Pending',
  recent:  'Recent',
};

const buildWhatsAppReminder = (entry: UdhaarEntry): string => {
  const msg =
`नमस्ते ${entry.name} जी 🙏

*Gupta Kirana & Retail* से आपका हिसाब:

📋 सामान: ${entry.items}
📅 तारीख: ${entry.lastPurchase}
💰 बकाया राशि: ₹${entry.balance.toLocaleString('en-IN')}

कृपया जल्द भुगतान करें।
UPI: 9876543210@paytm

धन्यवाद 🙏
— BharatBiz POS`;
  return msg;
};

export const UdhaarLedger: React.FC = () => {
  const [entries, setEntries] = useState<UdhaarEntry[]>(UDHAAR_DATA);
  const [paidId, setPaidId] = useState<string | null>(null);

  const totalOutstanding = entries.reduce((s, e) => s + e.balance, 0);
  const overdueCount = entries.filter(e => e.status === 'overdue').length;

  const sendReminder = (entry: UdhaarEntry) => {
    const msg = buildWhatsAppReminder(entry);
    const url = `https://wa.me/91${entry.phone}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  const markPaid = (id: string) => {
    setPaidId(id);
    setTimeout(() => {
      setEntries(prev => prev.filter(e => e.id !== id));
      setPaidId(null);
    }, 1200);
  };

  return (
    <div className="layout-udhaar-grid">

      {/* Main ledger */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div className="card-header">
          <div>
            <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '.4rem' }}>
              <IndianRupee size={16} color="var(--color-danger)" /> उधार खाता — Credit Ledger
            </div>
            <div className="card-subtitle">Track customer credit balances and send WhatsApp payment reminders</div>
          </div>
          <div style={{ display: 'flex', gap: '.4rem', alignItems: 'center' }}>
            <button className="btn btn-ghost btn-sm" onClick={() => exportUdhaarToCsv(entries)} style={{ fontSize: 'var(--text-xs)' }}>
              <Download size={13} color="var(--color-primary)" /> Export CSV
            </button>
            {overdueCount > 0 && (
              <span className="badge badge-danger"><AlertTriangle size={10} /> {overdueCount} overdue</span>
            )}
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '.75rem .9rem', display: 'flex', flexDirection: 'column', gap: '.55rem' }}>
          {entries.map(entry => (
            <div
              key={entry.id}
              className="fade-in"
              style={{
                border: `1px solid ${entry.status === 'overdue' ? 'rgba(212,87,63,.2)' : 'var(--color-border)'}`,
                borderRadius: 'var(--r-md)',
                padding: '.85rem',
                background: entry.status === 'overdue' ? 'rgba(212,87,63,.03)' : 'var(--color-surface)',
                opacity: paidId === entry.id ? 0.4 : 1,
                transition: 'opacity .4s',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '.4rem' }}>
                <div style={{ display: 'flex', gap: '.65rem', alignItems: 'flex-start', minWidth: 0 }}>
                  {/* Avatar */}
                  <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--color-primary-tint)', border: '1px solid rgba(15,107,92,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--color-primary)', fontSize: 'var(--text-base)', flexShrink: 0 }}>
                    {entry.name[0]}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, color: 'var(--color-ink)', fontSize: 'var(--text-sm)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{entry.name}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-ink-dim)', marginTop: '.1rem', display: 'flex', gap: '.4rem', alignItems: 'center', flexWrap: 'wrap' }}>
                      <span>{entry.phone}</span>
                      <span>·</span>
                      <Clock size={10} />
                      <span>{entry.daysSince}d ago</span>
                    </div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)', marginTop: '.25rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{entry.items}</div>
                  </div>
                </div>

                <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '.3rem', flexShrink: 0 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-lg)', fontWeight: 700, color: entry.status === 'overdue' ? 'var(--color-danger)' : 'var(--color-ink)' }}>
                    ₹{entry.balance.toLocaleString('en-IN')}
                  </span>
                  <span className={`badge ${STATUS_BADGE[entry.status]}`}>{STATUS_LABEL[entry.status]}</span>
                </div>
              </div>

              {/* Actions — Responsive wrap */}
              <div style={{ display: 'flex', gap: '.4rem', marginTop: '.75rem', flexWrap: 'wrap' }}>
                <button
                  className="btn btn-success btn-sm"
                  onClick={() => sendReminder(entry)}
                  style={{ flex: '1 1 140px', justifyContent: 'center' }}
                >
                  <MessageSquare size={13} /> WhatsApp Reminder
                </button>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => markPaid(entry.id)}
                  disabled={paidId === entry.id}
                  style={{ flex: '1 1 100px', justifyContent: 'center' }}
                >
                  <CheckCircle2 size={13} />
                  {paidId === entry.id ? 'Marking…' : 'Mark Paid'}
                </button>
              </div>
            </div>
          ))}

          {entries.length === 0 && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--color-ink-dim)', textAlign: 'center', padding: '3rem' }}>
              <CheckCircle2 size={38} style={{ marginBottom: '.75rem', opacity: .35, color: 'var(--color-success)' }} />
              <div style={{ fontSize: 'var(--text-base)', fontWeight: 600 }}>All dues cleared!</div>
              <div style={{ fontSize: 'var(--text-xs)', marginTop: '.3rem' }}>No outstanding udhaar balances</div>
            </div>
          )}
        </div>
      </div>

      {/* Summary sidebar */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '.9rem' }}>
        {/* Total outstanding */}
        <div className="card" style={{ padding: '1rem' }}>
          <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--color-ink-muted)', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: '.4rem' }}>TOTAL OUTSTANDING</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.6rem', fontWeight: 700, color: 'var(--color-danger)' }}>
            ₹{totalOutstanding.toLocaleString('en-IN')}
          </div>
          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)', marginTop: '.3rem' }}>{entries.length} active credit accounts</div>
        </div>

        {/* How WhatsApp reminder works */}
        <div className="card" style={{ padding: '1rem', background: 'var(--color-primary-tint)', border: '1px solid rgba(15,107,92,.15)' }}>
          <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '.5rem' }}>💬 WhatsApp Reminder Preview</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '.68rem', color: 'var(--color-ink-muted)', lineHeight: 1.7, background: '#fff', padding: '.65rem', borderRadius: 'var(--r-sm)', border: '1px solid var(--color-border)' }}>
            नमस्ते [नाम] जी 🙏<br />
            <br />
            *Gupta Kirana* से हिसाब:<br />
            📋 सामान: Atta ×2, Oil ×1<br />
            💰 बकाया: ₹1,850<br />
            <br />
            UPI: 9876543210@paytm<br />
            धन्यवाद 🙏
          </div>
          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)', marginTop: '.5rem' }}>
            Opens WhatsApp with this message pre-filled. No API needed.
          </div>
        </div>

        {/* Overdue summary */}
        <div className="card" style={{ padding: '1rem' }}>
          <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--color-ink-muted)', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: '.65rem' }}>BREAKDOWN</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '.4rem' }}>
            {[
              { label: 'Overdue (7+ days)',  val: `₹${entries.filter(e=>e.status==='overdue').reduce((s,e)=>s+e.balance,0).toLocaleString('en-IN')}`, color: 'var(--color-danger)' },
              { label: 'Pending (2–7 days)', val: `₹${entries.filter(e=>e.status==='pending').reduce((s,e)=>s+e.balance,0).toLocaleString('en-IN')}`, color: 'var(--color-ink-muted)' },
              { label: 'Recent (< 2 days)',  val: `₹${entries.filter(e=>e.status==='recent').reduce((s,e)=>s+e.balance,0).toLocaleString('en-IN')}`,  color: 'var(--color-success)' },
            ].map(r => (
              <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '.45rem .65rem', background: 'var(--color-surface-sub)', borderRadius: 'var(--r-sm)', fontSize: 'var(--text-xs)' }}>
                <span style={{ color: 'var(--color-ink-muted)' }}>{r.label}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: r.color }}>{r.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
