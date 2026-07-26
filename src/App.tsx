import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { POSBilling } from './components/POSBilling';
import { InventoryManager } from './components/InventoryManager';
import { GSTAuditPanel } from './components/GSTAuditPanel';
import { AnalyticsOverview } from './components/AnalyticsOverview';
import { UdhaarLedger } from './components/UdhaarLedger';
import { ReceiptScanner } from './components/ReceiptScanner';
import { VoiceBillingModal } from './components/VoiceBillingModal';
import { AddItemModal } from './components/AddItemModal';
import { RecentBillsModal, CompletedBillRecord } from './components/RecentBillsModal';
import { SettingsModal } from './components/SettingsModal';
import { HelpModal } from './components/HelpModal';
import { AgentLogModal } from './components/AgentLogModal';
import { NotificationsModal, SAMPLE_NOTIFICATIONS, StoreNotification } from './components/NotificationsModal';
import { ToastProvider } from './components/ToastManager';
import { CartItem } from './types/bharat';
import { CENTRAL_INVENTORY, InventoryItem } from './data/inventoryData';

export function App() {
  const [language, setLanguage] = useState<'HI' | 'EN'>('HI');
  const [activeTab, setActiveTab] = useState('pos');
  const [isOcrOpen, setIsOcrOpen] = useState(false);
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);
  const [isAddItemOpen, setIsAddItemOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isAgentLogsOpen, setIsAgentLogsOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState<StoreNotification[]>(SAMPLE_NOTIFICATIONS);

  // Store Settings State with LocalStorage persistence
  const [storeSettings, setStoreSettings] = useState(() => {
    const saved = localStorage.getItem('bharatbiz_store_settings');
    return saved ? JSON.parse(saved) : {
      storeName: 'Gupta Kirana & Retail',
      gstin: '27AAACG1234F1Z8',
      phone: '9876543210',
      upiId: '9876543210@paytm',
    };
  });

  // Central Inventory catalog state with LocalStorage persistence
  const [catalogItems, setCatalogItems] = useState<InventoryItem[]>(() => {
    const saved = localStorage.getItem('bharatbiz_catalog_items');
    return saved ? JSON.parse(saved) : CENTRAL_INVENTORY;
  });

  // Today's completed sales history state with LocalStorage persistence
  const [recentBills, setRecentBills] = useState<CompletedBillRecord[]>(() => {
    const saved = localStorage.getItem('bharatbiz_recent_bills');
    return saved ? JSON.parse(saved) : [
      {
        id: 'bill-init-1',
        invoiceNo: 'INV-2026-0841',
        timestamp: '07:45 PM',
        items: [{ ...CENTRAL_INVENTORY[0], qty: 1 }, { ...CENTRAL_INVENTORY[4], qty: 2 }],
        grandTotal: 470,
        paymentMode: 'UPI',
        phone: '9876543210',
      },
      {
        id: 'bill-init-2',
        invoiceNo: 'INV-2026-0840',
        timestamp: '06:15 PM',
        items: [{ ...CENTRAL_INVENTORY[2], qty: 2 }, { ...CENTRAL_INVENTORY[5], qty: 1 }],
        grandTotal: 110,
        paymentMode: 'CASH',
        phone: '9812345678',
      },
    ];
  });

  // Initialize cart with initial items
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { ...CENTRAL_INVENTORY[0], qty: 2 },
    { ...CENTRAL_INVENTORY[2], qty: 3 },
    { ...CENTRAL_INVENTORY[1], qty: 1 },
  ]);

  // Persist state updates to LocalStorage
  useEffect(() => {
    localStorage.setItem('bharatbiz_store_settings', JSON.stringify(storeSettings));
  }, [storeSettings]);

  useEffect(() => {
    localStorage.setItem('bharatbiz_catalog_items', JSON.stringify(catalogItems));
  }, [catalogItems]);

  useEffect(() => {
    localStorage.setItem('bharatbiz_recent_bills', JSON.stringify(recentBills));
  }, [recentBills]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleRecordCompletedBill = (newBill: CompletedBillRecord) => {
    setRecentBills(prev => [newBill, ...prev]);
  };

  const handleAddNewCatalogItem = (newItem: InventoryItem) => {
    setCatalogItems(prev => [newItem, ...prev]);
  };

  const handleAddItem = (item: CartItem) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.name === item.name || i.id === item.id);
      const availableStock = item.stockQty ?? 99;

      if (existing) {
        if (existing.qty >= availableStock) {
          return prev;
        }
        return prev.map(i => i.id === existing.id ? { ...i, qty: i.qty + 1 } : i);
      }

      const initialQty = Math.min(item.qty || 1, availableStock);
      return [...prev, { ...item, id: `item-${Date.now()}-${Math.random()}`, qty: initialQty }];
    });
  };

  const handleUpdateQty = (id: string, newQty: number) => {
    if (newQty <= 0) {
      setCartItems(prev => prev.filter(i => i.id !== id));
      return;
    }
    setCartItems(prev => prev.map(i => {
      if (i.id === id) {
        const maxStock = i.stockQty ?? 99;
        const clampedQty = Math.min(newQty, maxStock);
        return { ...i, qty: clampedQty };
      }
      return i;
    }));
  };

  const handleApplyImportedItems = (items: CartItem[]) => {
    items.forEach(handleAddItem);
    setActiveTab('pos');
  };

  return (
    <ToastProvider>
      <div className="app-shell">
        <Sidebar
          language={language}
          onToggleLanguage={() => setLanguage(l => l === 'HI' ? 'EN' : 'HI')}
          onOpenOcrModal={() => setIsOcrOpen(true)}
          onOpenVoiceModal={() => setIsVoiceOpen(true)}
          onOpenSettingsModal={() => setIsSettingsOpen(true)}
          onOpenHelpModal={() => setIsHelpOpen(true)}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          storeName={storeSettings.storeName}
          gstin={storeSettings.gstin}
        />

        <div className="main-area">
          <Topbar
            activeTab={activeTab}
            language={language}
            cartCount={cartItems.length}
            unreadNotificationsCount={unreadCount}
            onToggleLanguage={() => setLanguage(l => l === 'HI' ? 'EN' : 'HI')}
            onOpenAgentLogs={() => setIsAgentLogsOpen(true)}
            onOpenNotifications={() => setIsNotificationsOpen(true)}
            onOpenOcrModal={() => setIsOcrOpen(true)}
            onOpenVoiceModal={() => setIsVoiceOpen(true)}
            onOpenSettingsModal={() => setIsSettingsOpen(true)}
            onOpenHelpModal={() => setIsHelpOpen(true)}
          />

          <div className="page-content">
            {activeTab === 'pos' && (
              <div className="pos-tab-container">
                <POSBilling
                  language={language}
                  catalogItems={catalogItems}
                  cartItems={cartItems}
                  onUpdateQty={handleUpdateQty}
                  onRemoveItem={id => setCartItems(prev => prev.filter(i => i.id !== id))}
                  onAddItem={handleAddItem}
                  onClearCart={() => setCartItems([])}
                  onOpenAddItemModal={() => setIsAddItemOpen(true)}
                  onOpenHistoryModal={() => setIsHistoryOpen(true)}
                  onRecordCompletedBill={handleRecordCompletedBill}
                  recentBillsCount={recentBills.length}
                />
              </div>
            )}
            {activeTab === 'inventory'  && (
              <InventoryManager
                catalogItems={catalogItems}
                onOpenAddItemModal={() => setIsAddItemOpen(true)}
              />
            )}
            {activeTab === 'gst-audit'  && <GSTAuditPanel />}
            {activeTab === 'analytics'  && <AnalyticsOverview />}
            {activeTab === 'udhaar'     && <UdhaarLedger />}
          </div>
        </div>

        <ReceiptScanner isOpen={isOcrOpen} onClose={() => setIsOcrOpen(false)} onApplyOcrItems={handleApplyImportedItems} />
        <VoiceBillingModal isOpen={isVoiceOpen} onClose={() => setIsVoiceOpen(false)} onApplyVoiceItems={handleApplyImportedItems} />
        <AddItemModal isOpen={isAddItemOpen} onClose={() => setIsAddItemOpen(false)} onAddNewItem={handleAddNewCatalogItem} />
        <RecentBillsModal isOpen={isHistoryOpen} onClose={() => setIsHistoryOpen(false)} recentBills={recentBills} />

        <SettingsModal
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
          storeName={storeSettings.storeName}
          gstin={storeSettings.gstin}
          phone={storeSettings.phone}
          upiId={storeSettings.upiId}
          onSaveSettings={setStoreSettings}
        />

        <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
        <AgentLogModal isOpen={isAgentLogsOpen} onClose={() => setIsAgentLogsOpen(false)} />
        <NotificationsModal
          isOpen={isNotificationsOpen}
          onClose={() => setIsNotificationsOpen(false)}
          notifications={notifications}
          onMarkAllRead={handleMarkAllNotificationsRead}
        />
      </div>
    </ToastProvider>
  );
}
