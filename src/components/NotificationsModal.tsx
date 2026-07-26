import React from 'react';
import { Bell, X, AlertTriangle, CheckCircle2, Send, ShieldCheck, Clock } from 'lucide-react';

export interface StoreNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'danger' | 'warning' | 'success' | 'info';
  read: boolean;
}

export const SAMPLE_NOTIFICATIONS: StoreNotification[] = [
  {
    id: 'n1',
    title: 'Low Stock Alert (स्टॉक अलर्ट)',
    message: '3 items (Aashirvaad Atta, Fortune Oil, Amul Butter) are below threshold.',
    time: '10 min ago',
    type: 'danger',
    read: false,
  },
  {
    id: 'n2',
    title: 'Udhaar Overdue Notice (उधार बकाया)',
    message: 'Rajesh Sharma (₹1,850) and Mohan Lal (₹1,200) balances are 7+ days overdue.',
    time: '25 min ago',
    type: 'warning',
    read: false,
  },
  {
    id: 'n3',
    title: 'Supplier Purchase Orders Sent',
    message: 'AI Smart Reorder Agent generated and dispatched 3 supplier POs via WhatsApp.',
    time: '1 hour ago',
    type: 'success',
    read: false,
  },
  {
    id: 'n4',
    title: 'GST Compliance Audit Complete',
    message: 'GST Compliance Auditor reconciled 3 invoice rate discrepancies for GSTR-1.',
    time: '2 hours ago',
    type: 'info',
    read: true,
  },
];

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: StoreNotification[];
  onMarkAllRead: () => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllRead,
}) => {
  if (!isOpen) return null;

  const iconForType = (type: string) => {
    switch (type) {
      case 'danger':  return <AlertTriangle size={15} color="var(--color-danger)" />;
      case 'warning': return <Clock size={15} color="#D97706" />;
      case 'success': return <Send size={15} color="var(--color-success)" />;
      default:        return <ShieldCheck size={15} color="var(--color-primary)" />;
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box" style={{ maxWidth: '480px' }}>
        <div className="modal-header">
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-ink)', display: 'flex', alignItems: 'center', gap: '.45rem' }}>
              <Bell size={18} color="var(--color-primary)" /> Merchant Notifications Center
            </h3>
            <p style={{ fontSize: '.78rem', color: 'var(--color-ink-muted)', marginTop: '.15rem' }}>
              Real-time store alerts, low-stock warnings & GST updates
            </p>
          </div>
          <button onClick={onClose} className="btn btn-ghost btn-sm"><X size={15} /></button>
        </div>

        <div className="modal-body" style={{ padding: '.85rem 1.15rem', maxHeight: '380px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '.55rem' }}>
          {notifications.map(n => (
            <div
              key={n.id}
              style={{
                padding: '.75rem .9rem',
                borderRadius: 'var(--r-md)',
                background: n.read ? 'var(--color-surface)' : 'var(--color-surface-sub)',
                border: `1px solid ${n.type === 'danger' ? 'rgba(212,87,63,.2)' : 'var(--color-border)'}`,
                display: 'flex',
                gap: '.65rem',
                alignItems: 'flex-start',
              }}
            >
              <div style={{ marginTop: '.15rem', flexShrink: 0 }}>
                {iconForType(n.type)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '.15rem' }}>
                  <span style={{ fontWeight: 700, fontSize: 'var(--text-sm)', color: 'var(--color-ink)' }}>{n.title}</span>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-dim)', fontFamily: 'var(--font-mono)' }}>{n.time}</span>
                </div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)', lineHeight: 1.4 }}>{n.message}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="modal-footer">
          <button className="btn btn-ghost btn-sm" onClick={onMarkAllRead}>
            <CheckCircle2 size={13} /> Mark All Read
          </button>
          <button className="btn btn-primary btn-sm" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};
