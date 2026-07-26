import React, { useState, useEffect } from 'react';
import { Bell, Terminal, Globe, Camera, Mic } from 'lucide-react';

interface TopbarProps {
  activeTab: string;
  language: 'HI' | 'EN';
  cartCount: number;
  unreadNotificationsCount: number;
  onToggleLanguage: () => void;
  onOpenAgentLogs: () => void;
  onOpenNotifications: () => void;
  onOpenOcrModal: () => void;
  onOpenVoiceModal: () => void;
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
  onOpenOcrModal,
  onOpenVoiceModal,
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
        {/* Quick AI Action: Scan Receipt Photo */}
        <button
          onClick={onOpenOcrModal}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '.3rem',
            padding: '.28rem .65rem',
            borderRadius: 'var(--r-full)',
            fontSize: 'var(--text-xs)',
            fontWeight: 700,
            border: '1px solid rgba(15,107,92,.25)',
            background: 'var(--color-primary-tint)',
            color: 'var(--color-primary)',
            cursor: 'pointer',
          }}
          title="Scan Receipt Photo (रसीद फोटो स्कैन करें)"
        >
          <Camera size={13} color="var(--color-primary)" />
          <span>OCR Scan</span>
        </button>

        {/* Quick AI Action: Voice Billing */}
        <button
          onClick={onOpenVoiceModal}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '.3rem',
            padding: '.28rem .65rem',
            borderRadius: 'var(--r-full)',
            fontSize: 'var(--text-xs)',
            fontWeight: 700,
            border: '1px solid rgba(212,87,63,.25)',
            background: 'var(--color-danger-tint)',
            color: 'var(--color-danger)',
            cursor: 'pointer',
          }}
          title="Voice Billing (आवाज़ से बिल बनाएं)"
        >
          <Mic size={13} color="var(--color-danger)" />
          <span>Voice</span>
        </button>

        {/* Language Toggle Button */}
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
            background: 'var(--color-surface-sub)',
            color: 'var(--color-ink)',
            cursor: 'pointer',
          }}
          title="Click to view AI Agent Execution Logs"
        >
          <Terminal size={12} color="var(--color-primary)" />
          <span>Logs</span>
        </button>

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
