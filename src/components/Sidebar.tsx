import React from 'react';
import {
  ShoppingCart, Package, ShieldCheck, BarChart3,
  Camera, Mic, Languages, Store, Settings, HelpCircle, BookOpen
} from 'lucide-react';

interface SidebarProps {
  language: 'HI' | 'EN';
  onToggleLanguage: () => void;
  onOpenOcrModal: () => void;
  onOpenVoiceModal: () => void;
  onOpenSettingsModal: () => void;
  onOpenHelpModal: () => void;
  activeTab: string;
  onSelectTab: (tab: string) => void;
  storeName?: string;
  gstin?: string;
}

const NAV = [
  { id: 'pos',       icon: ShoppingCart, labelHI: 'काउंटर बिलिंग',       labelEN: 'Counter POS'         },
  { id: 'inventory', icon: Package,       labelHI: 'स्टॉक & इन्वेंटरी',   labelEN: 'Smart Inventory'     },
  { id: 'gst-audit', icon: ShieldCheck,   labelHI: 'जीएसटी ऑडिटर',        labelEN: 'GST Agent Audit'     },
  { id: 'analytics', icon: BarChart3,     labelHI: 'बिक्री रिपोर्ट',      labelEN: 'Sales Analytics'     },
  { id: 'udhaar',    icon: BookOpen,      labelHI: 'उधार खाता',            labelEN: 'Udhaar Ledger'       },
];

/* Inline SVG logo mark — ledger lines + awning + red dot */
const LogoMark = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Awning / ledger lines */}
    <rect x="3"  y="7"  width="18" height="2.2" rx="1.1" fill="white"/>
    <rect x="3"  y="11.4" width="14" height="2"   rx="1"   fill="rgba(255,255,255,.75)"/>
    <rect x="3"  y="15.4" width="10" height="2"   rx="1"   fill="rgba(255,255,255,.5)"/>
    {/* Dot — agent-verified / reconciled */}
    <circle cx="19" cy="16.4" r="2.5" fill="#D4573F"/>
  </svg>
);

export const Sidebar: React.FC<SidebarProps> = ({
  language,
  onToggleLanguage,
  onOpenOcrModal,
  onOpenVoiceModal,
  onOpenSettingsModal,
  onOpenHelpModal,
  activeTab,
  onSelectTab,
  storeName = 'Gupta Kirana & Retail',
  gstin = '27AAACG1234F1Z8',
}) => {
  const t = (en: string, hi: string) => language === 'HI' ? hi : en;

  return (
    <aside className="sidebar">
      {/* Brand */}
      <div className="sidebar-brand">
        <div className="sidebar-logo" style={{ width: 34, height: 34, borderRadius: 8, overflow: 'hidden', flexShrink: 0, border: '1px solid rgba(255,255,255,.15)' }}>
          <img src="/favicon.png" alt="BharatBiz AI Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        </div>
        <div>
          <div className="sidebar-name">BharatBiz</div>
          <div className="sidebar-tagline">MSME BUSINESS OS</div>
        </div>
      </div>

      {/* Store chip */}
      <div className="store-chip" onClick={onOpenSettingsModal} style={{ cursor: 'pointer' }} title="Click to edit Store Settings">
        <div className="store-chip-name" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{storeName}</div>
        <div className="store-chip-meta">
          <span className="gstin-dot" />
          <span>{gstin}</span>
        </div>
      </div>

      {/* AI Agent Actions */}
      <div className="sidebar-actions">
        <button className="btn btn-sidebar btn-full btn-sm" onClick={onOpenOcrModal}>
          <Camera size={14} />
          {t('Scan Receipt Photo', 'रसीद फोटो स्कैन करें')}
        </button>
        <button className="btn btn-sidebar btn-full btn-sm" onClick={onOpenVoiceModal}>
          <Mic size={14} />
          {t('Voice Billing (Hindi)', 'आवाज़ से बिल बनाएं')}
        </button>
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        <div className="nav-label">Navigation</div>
        {NAV.map(({ id, icon: Icon, labelHI, labelEN }) => (
          <button
            key={id}
            className={`nav-item${activeTab === id ? ' active' : ''}`}
            onClick={() => onSelectTab(id)}
          >
            <Icon size={15} />
            {t(labelEN, labelHI)}
          </button>
        ))}
      </nav>

      {/* Bottom */}
      <div className="sidebar-bottom">
        <button
          className="btn btn-sidebar btn-full btn-sm"
          onClick={onToggleLanguage}
          style={{ justifyContent: 'flex-start' }}
        >
          <Languages size={14} />
          {language === 'HI' ? 'Switch to English' : 'हिंदी में बदलें'}
        </button>

        <div style={{ display: 'flex', gap: '.4rem', alignItems: 'center' }}>
          <button className="btn btn-sidebar btn-sm" onClick={onOpenSettingsModal} style={{ flex: 1, justifyContent: 'center' }} title="Store Settings">
            <Settings size={13} />
          </button>
          <button className="btn btn-sidebar btn-sm" onClick={onOpenHelpModal} style={{ flex: 1, justifyContent: 'center' }} title="Help & Support Guide">
            <HelpCircle size={13} />
          </button>
          <div className="agent-status-pill" style={{ flex: 2 }}>
            <span className="agent-dot" />
            AI Agents Active
          </div>
        </div>
      </div>
    </aside>
  );
};
