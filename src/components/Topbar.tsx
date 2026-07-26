import React, { useState, useEffect } from 'react';
import { Bell, Terminal, Globe } from 'lucide-react';

interface TopbarProps {
  activeTab: string;
  language: 'HI' | 'EN';
  cartCount: number;
  unreadNotificationsCount: number;
  onToggleLanguage: () => void;
  onOpenAgentLogs: () => void;
  onOpenNotifications: () => void;
}

const PAGE_META: Record<string, { en: string; hi: string; subEN: string; subHI: string }> = {
  pos:         { en: 'Counter POS — Billing & Checkout',         hi: 'काउंटर बिलिंग और चेकआउट',        subEN: 'Add items, calculate GST, send WhatsApp invoices',            subHI: 'सामान जोड़ें, जीएसटी हिसाब करें, व्हाट्सएप बिल भेजें' },
  inventory:   { en: 'Smart Inventory & Auto-Reorder',           hi: 'स्टॉक और ऑटो रीऑर्डर मैनेजर',   subEN: 'AI monitors stock levels and dispatches supplier purchase orders', subHI: 'AI स्टॉक देखता है और सप्लायर को ऑर्डर भेजता है' },
  'gst-audit': { en: 'Autonomous GST Compliance Auditor',        hi: 'स्वचालित जीएसटी अनुपालन ऑडिटर', subEN: 'Agent detects discrepancies, auto-corrects and exports GSTR-1',    subHI: 'AI Agent गलतियाँ ठीक करता है और GSTR-1 एक्सपोर्ट करता है' },
  analytics:   { en: 'Sales Analytics & UPI Reconciliation',     hi: 'बिक्री विश्लेषण और UPI सुलह',    subEN: 'Daily revenue, payment modes, margins and top customers',         subHI: 'दैनिक राजस्व, भुगतान मोड, मार्जिन और शीर्ष ग्राहक' },
  udhaar:      { en: 'Udhaar Ledger — Credit Management',        hi: 'उधार खाता — क्रेडिट प्रबंधन',   subEN: 'Track customer dues and send WhatsApp payment reminders',         subHI: 'ग्राहक बकाया ट्रैक करें और व्हाट्सएप रिमाइंडर भेजें' },
};

export const Topbar: React.FC<TopbarProps> = ({
  activeTab,
  language,
  cartCount,
  unreadNotificationsCount,
  onToggleLanguage,
  onOpenAgentLogs,
  onOpenNotifications,
}) => {
  const meta = PAGE_META[activeTab] ?? PAGE_META.pos;
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const on  = () => setIsOnline(true);
    const off = () => setIsOnline(false);
    window.addEventListener('online',  on);
    window.addEventListener('offline', off);
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off); };
  }, []);

  return (
    <div className="topbar">
      <div>
        <div className="topbar-title">
          {language === 'HI' ? meta.hi : meta.en}
        </div>
        <div className="topbar-subtitle">
          {language === 'HI' ? meta.subHI : meta.subEN}
        </div>
      </div>

      <div className="topbar-actions">
        {/* Language Toggle Button (Visible on Mobile & Desktop) */}
        <button
          onClick={onToggleLanguage}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '.3rem',
            padding: '.28rem .65rem',
            borderRadius: 'var(--r-full)',
            fontSize: 'var(--text-xs)',
            fontWeight: 700,
            border: '1px solid var(--color-border)',
            background: 'var(--color-surface)',
            color: 'var(--color-ink)',
            cursor: 'pointer',
          }}
          title="Switch Language (भाषा बदलें)"
        >
          <Globe size={12} color="var(--color-primary)" />
          <span>{language === 'HI' ? 'English' : 'हिंदी'}</span>
        </button>

        {/* Offline / Online indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '.35rem', padding: '.28rem .65rem', borderRadius: 'var(--r-full)', fontSize: 'var(--text-xs)', fontWeight: 700, border: '1px solid', background: isOnline ? 'var(--color-success-tint)' : 'var(--color-danger-tint)', borderColor: isOnline ? 'rgba(62,139,92,.2)' : 'rgba(212,87,63,.2)', color: isOnline ? 'var(--color-success)' : 'var(--color-danger)' }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'currentColor', display: 'inline-block' }} />
          {isOnline ? 'Synced' : 'Offline'}
        </div>

        {/* Agent Logs Trigger */}
        <button
          onClick={onOpenAgentLogs}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '.35rem',
            padding: '.28rem .65rem',
            borderRadius: 'var(--r-full)',
            fontSize: 'var(--text-xs)',
            fontWeight: 700,
            border: '1px solid rgba(15,107,92,.2)',
            background: 'var(--color-primary-tint)',
            color: 'var(--color-primary)',
            cursor: 'pointer',
          }}
          title="Click to view AI Agent Execution Logs"
        >
          <Terminal size={12} color="var(--color-primary)" />
          <span>Logs</span>
        </button>

        {activeTab === 'pos' && cartCount > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '.4rem', padding: '.3rem .7rem', background: 'var(--color-primary-tint)', border: '1px solid rgba(15,107,92,.2)', borderRadius: 'var(--r-full)', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--color-primary)' }}>
            🛒 {cartCount}
          </div>
        )}

        {/* Notification Bell with Badge */}
        <button
          className="btn btn-ghost btn-sm"
          onClick={onOpenNotifications}
          style={{ position: 'relative' }}
          title="Store Alerts & Notifications"
        >
          <Bell size={14} />
          {unreadNotificationsCount > 0 && (
            <span
              style={{
                position: 'absolute',
                top: '-2px',
                right: '-2px',
                width: '15px',
                height: '15px',
                borderRadius: '50%',
                background: 'var(--color-danger)',
                color: '#fff',
                fontSize: '9px',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 4px rgba(212,87,63,.5)',
              }}
            >
              {unreadNotificationsCount}
            </span>
          )}
        </button>
      </div>
    </div>
  );
};
