import React from 'react';
import { TrendingUp, QrCode, Users, ArrowUpRight, TrendingDown } from 'lucide-react';

/* Design doc rule: 2 colors for metrics
   Today's Sales + UPI → success (money-in)
   Net Profit Margin   → primary (hero brand metric)
   Udhaar Outstanding  → danger  (attention/risk)
*/
const METRICS = [
  { label: "Today's Sales",      value: '₹18,450', sub: '+24% vs yesterday',   color: 'var(--color-success)', icon: TrendingUp,  up: true  },
  { label: 'UPI Receipts',       value: '₹14,200', sub: '77% of total',        color: 'var(--color-success)', icon: QrCode,      up: true  },
  { label: 'Net Profit Margin',  value: '18.5%',   sub: '₹3,413 net profit',   color: 'var(--color-primary)', icon: ArrowUpRight,up: true  },
  { label: 'Udhaar Outstanding', value: '₹4,250',  sub: '3 pending balances',  color: 'var(--color-danger)',  icon: Users,       up: false },
];

const PAYMENT_MODES = [
  { label: 'UPI (PhonePe / GPay / Paytm)', amount: '₹14,200', pct: 77, color: 'var(--color-success)' },
  { label: 'Cash Collections',             amount: '₹3,250',  pct: 18, color: 'var(--color-primary)' },
  { label: 'Credit / Udhaar Ledger',       amount: '₹1,000',  pct: 5,  color: 'var(--color-danger)'  },
];

const CUSTOMERS = [
  { name: 'Rajesh Sharma', phone: '+91-9876543210', visits: 18, spent: '₹4,850' },
  { name: 'Priya Verma',   phone: '+91-9812345678', visits: 12, spent: '₹3,400' },
  { name: 'Amit Patel',    phone: '+91-9988776655', visits: 9,  spent: '₹2,650' },
];

const TOP_ITEMS = [
  { name: 'Aashirvaad Atta 5kg', sold: 42, revenue: '₹9,660' },
  { name: 'Fortune Oil 1L',      sold: 28, revenue: '₹4,060' },
  { name: 'Surf Excel 1kg',      sold: 19, revenue: '₹3,705' },
  { name: 'Red Label Tea 250g',  sold: 15, revenue: '₹1,800' },
];

/* Activity strip — same 2-color rule */
const ACTIVITY = [
  { label: '84 bills raised',           badge: 'badge-success' },
  { label: '₹18,450 collected',         badge: 'badge-success' },
  { label: '₹25,650 GST filed',         badge: 'badge-primary' },
  { label: '2 supplier POs dispatched', badge: 'badge-primary' },
  { label: '3 udhaar reminders sent',   badge: 'badge-danger'  },
];

export const AnalyticsOverview: React.FC = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '.9rem', height: '100%', overflowY: 'auto' }}>

    {/* Metric row */}
    <div className="layout-analytics-metrics">
      {METRICS.map(({ label, value, sub, color, icon: Icon, up }) => (
        <div key={label} className="metric-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div className="metric-label">{label}</div>
            <div style={{ width: 30, height: 30, borderRadius: 'var(--r-sm)', background: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon size={14} color={color} />
            </div>
          </div>
          <div className="metric-value" style={{ color }}>{value}</div>
          <div className={`metric-change ${up ? 'up' : 'down'}`}>
            {up ? <ArrowUpRight size={11} /> : <TrendingDown size={11} />} {sub}
          </div>
        </div>
      ))}
    </div>

    {/* Middle row */}
    <div className="layout-analytics-middle">

      {/* Payment breakdown */}
      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">Payment Mode Breakdown</div>
            <div className="card-subtitle">Reconciled receipts by channel</div>
          </div>
        </div>
        <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: '.8rem' }}>
          {PAYMENT_MODES.map(m => (
            <div key={m.label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', marginBottom: '.3rem' }}>
                <span style={{ color: m.color, fontWeight: 600 }}>{m.label}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--color-ink)' }}>{m.amount} ({m.pct}%)</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${m.pct}%`, background: m.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top customers */}
      <div className="card">
        <div className="card-header"><div className="card-title">Top Customers</div></div>
        <div style={{ padding: '.6rem' }}>
          <table className="data-table">
            <thead><tr><th>Customer</th><th style={{ textAlign: 'right' }}>Spent</th></tr></thead>
            <tbody>
              {CUSTOMERS.map((c, i) => (
                <tr key={i}>
                  <td>
                    <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{c.name}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-ink-dim)' }}>{c.visits} orders</div>
                  </td>
                  {/* Money → success */}
                  <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--color-success)' }}>{c.spent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Top items */}
      <div className="card">
        <div className="card-header"><div className="card-title">Top Selling Items</div></div>
        <div style={{ padding: '.6rem' }}>
          <table className="data-table">
            <thead><tr><th>Item</th><th style={{ textAlign: 'right' }}>Revenue</th></tr></thead>
            <tbody>
              {TOP_ITEMS.map((item, i) => (
                <tr key={i}>
                  <td>
                    <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{item.name}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-ink-dim)' }}>{item.sold} units sold</div>
                  </td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--color-success)' }}>{item.revenue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    {/* Activity strip — 2-color rule enforced */}
    <div className="card" style={{ padding: '.85rem 1.15rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', flexWrap: 'wrap' }}>
        <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--color-ink-muted)', marginRight: '.2rem' }}>TODAY'S ACTIVITY:</span>
        {ACTIVITY.map(({ label, badge }) => (
          <span key={label} className={`badge ${badge}`}>{label}</span>
        ))}
      </div>
    </div>
  </div>
);
