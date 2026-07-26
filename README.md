# BharatBiz AI 🇮🇳
### Autonomous MSME Business OS for India

[![Live Demo](https://img.shields.io/badge/🌐%20Live%20Demo-bharatbiz.logiclane.online-0F6B5C?style=for-the-badge)](https://bharatbiz.logiclane.online/)
[![GitHub](https://img.shields.io/badge/GitHub-PankajKumar--11%2FBharatBiz-181717?style=for-the-badge&logo=github)](https://github.com/PankajKumar-11/BharatBiz)

> **Enterprise-grade POS, GST Compliance & Business OS**  
> Giving 63 million Indian Kiranas and MSMEs the power of an AI-first accounting & billing platform.

🔗 **Live App**: **[https://bharatbiz.logiclane.online](https://bharatbiz.logiclane.online/)**

---

## 🎯 Problem Statement

Over **63 million MSMEs** and Kirana stores in India manage their daily billing, inventory, and GST compliance using paper registers or basic Excel sheets. They face:

- Manual GST calculation errors leading to notices from tax authorities
- No WhatsApp-native invoicing (their primary communication channel)
- Zero real-time stock monitoring; reorders happen only when shelves are empty
- Language barrier — most shopkeepers are more comfortable in Hindi than English software

**BharatBiz AI** solves all of this with an autonomous, AI-agent-powered Business OS.

---

## 🤖 AI Agent Architecture

BharatBiz uses **4 autonomous AI agents** orchestrated together:

```
┌─────────────────────────────────────────────────────────────┐
│                     BharatBiz AI Agents                      │
├─────────────────┬──────────────────┬────────────┬───────────┤
│  Vision Agent   │  Voice Agent     │ GST Agent  │ Reorder   │
│  (OCR Scanner)  │  (Hindi/English) │ (Auditor)  │ Agent     │
│                 │                  │            │           │
│ Scans printed   │ Parses spoken    │ Detects    │ Monitors  │
│ & handwritten   │ orders in Hindi  │ HSN/GST    │ stock,    │
│ receipts into   │ or Hinglish,     │ mismatches,│ triggers  │
│ structured      │ converts to      │ auto-fixes │ supplier  │
│ GST line items  │ itemised bill    │ ledger     │ WhatsApp  │
│                 │                  │ entries    │ POs       │
└─────────────────┴──────────────────┴────────────┴───────────┘
```

---

## ✨ Features

### 1. 🧾 Counter POS — Bilingual Billing
- One-click checkout with automatic **CGST + SGST calculation** per HSN code
- Category-filtered product catalog with live stock levels
- **UPI / Cash / Udhaar** payment mode selection
- Instant **WhatsApp GST Invoice** dispatch & 80mm Thermal Receipt printing
- Full Hindi UI support — shopkeepers switch with one click

### 2. 📸 Visual Receipt Scanner (AI Vision Agent)
- Upload a photo of any handwritten bill or printed tax invoice
- AI extracts **item names, quantities, prices, GST rates and HSN codes**
- Items auto-imported directly into the active bill
- Works on blurry phone photos, WhatsApp-forwarded receipts

### 3. 🎤 Voice Billing — Hindi/Hinglish/English
- Tap mic, speak: *"दो पैकेट आटा और तीन Tata नमक जोड़ो"*
- Native Web Speech API microphone integration
- AI matches spoken items to catalog, applies correct GST rates

### 4. 🛡️ Autonomous GST Compliance Auditor
- AI Agent continuously scans the tax ledger for:
  - Wrong GST rates applied to HSN codes
  - IGST vs CGST/SGST misclassification  
  - Missing HSN codes on invoices
- **Auto-corrects** all discrepancies in the ledger
- One-click **GSTR-1 / GSTR-3B tax return export**

### 5. 📦 Smart Inventory & Auto-Reorder Agent
- Real-time stock level monitoring against configurable reorder thresholds
- AI automatically generates **Supplier Purchase Orders** when stock falls low
- POs dispatched via WhatsApp to suppliers with item, quantity and estimated cost

### 6. 📒 Udhaar Ledger (Credit Management)
- Track customer credit balances with overdue & pending status badges
- One-click **WhatsApp Payment Reminders** pre-filled with customer dues
- Mark-as-paid customer ledger workflow

### 7. 📊 Sales Analytics & UPI Reconciliation
- Daily revenue breakdown by payment mode (UPI, Cash, Udhaar)
- Dynamic UPI QR Code generator for exact bill grand totals
- Net profit margin, top selling items, repeat customer tracking

---

## 🚀 Quick Start

🔗 **Try the live app**: [https://bharatbiz.logiclane.online](https://bharatbiz.logiclane.online/)

Or run locally:

```bash
# Clone the repo
git clone https://github.com/PankajKumar-11/BharatBiz.git
cd BharatBiz

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend Framework | React 18 + TypeScript |
| Build Tool | Vite 5 |
| UI / Styling | Vanilla CSS with custom design system tokens |
| Icons | Lucide React |
| Animations & Effects | CSS keyframes + canvas-confetti |
| Audio & Speech | Web Speech API (`SpeechRecognition`) |
| State & Caching | React Hooks + LocalStorage Persistence |
| Fonts | Space Grotesk + Inter + JetBrains Mono (Google Fonts) |

---

## 📁 Project Structure

```
src/
├── App.tsx                    # Root app shell — sidebar + topbar + modals
├── index.css                  # Complete design system tokens & responsive CSS
├── data/
│   └── inventoryData.ts       # Centralized 12-item inventory & stock catalog
├── components/
│   ├── Sidebar.tsx            # Deep teal sidebar navigation & store info
│   ├── Topbar.tsx             # Header bar with online/offline status indicator
│   ├── POSBilling.tsx         # Counter POS & dual checkout (Print / WhatsApp)
│   ├── InventoryManager.tsx   # Stock table + auto-reorder POs + add product
│   ├── GSTAuditPanel.tsx      # Autonomous GST compliance auditor
│   ├── AnalyticsOverview.tsx  # Sales metrics & UPI reconciliation
│   ├── UdhaarLedger.tsx       # Customer credit ledger & WhatsApp reminders
│   ├── ReceiptScanner.tsx     # AI Vision receipt OCR modal
│   ├── VoiceBillingModal.tsx  # Web Speech API Hindi/English voice billing modal
│   ├── UpiQrModal.tsx         # Dynamic UPI QR code payment generator modal
│   ├── PrintReceiptModal.tsx  # 80mm GST thermal tax invoice preview modal
│   ├── RecentBillsModal.tsx   # Today's completed sales history log
│   ├── AddItemModal.tsx       # Add new product to catalog modal
│   ├── SettingsModal.tsx      # Store Name, GSTIN, Phone & UPI VPA settings
│   ├── HelpModal.tsx          # Merchant guide & support helpline
│   └── AgentLogDrawer.tsx     # Live AI Agent execution terminal log
└── services/
    ├── gstAgent.ts            # GST calculation, audit & GSTR export logic
    ├── ocrScanner.ts          # Visual receipt parsing agent
    └── voiceAssistant.ts      # Voice command NLP & catalog matching
```

---

## 📖 Feature Walkthrough

1. **Counter POS** → Click catalog item cards → Choose UPI / Cash → Click "Print & Save" or "WhatsApp Bill".
2. **Dynamic UPI QR** → Click "QR" button on billing panel → Displays dynamic QR code for exact bill grand total.
3. **Voice Billing** → Click "आवाज़ से बिल बनाएं" → Speak in Hindi or English → AI matches catalog items.
4. **Receipt Photo OCR** → Click "रसीद फोटो स्कैन करें" → Upload bill photo → AI extracts line items & GST rates.
5. **GST Auditor** → "जीएसटी ऑडिटर" tab → See auto-corrected tax mismatches → "Export GSTR-1".
6. **Smart Inventory** → "स्टॉक & इन्वेंटरी" tab → Click "Run AI Reorder Agent" → Supplier POs auto-dispatched.
7. **Udhaar Ledger** → "उधार खाता" tab → Click "Send WhatsApp Reminder" to send Hindi payment notices.

---

## 🌍 Impact

- **63M+ MSMEs** in India have no digital GST compliance tool
- **₹2.4 lakh crore** in GST penalties issued to small businesses in FY2025
- **70%** of Kirana communication happens on WhatsApp — BharatBiz meets them there
- **Hindi-first** design removes the language barrier that excludes Tier-2/3 city merchants

---

## 👤 License & Author

**BharatBiz AI** — Built by Pankaj Kumar  
*"Giving every Kirana and MSME the power of an enterprise Business OS"*

🔗 **Live App**: [https://bharatbiz.logiclane.online](https://bharatbiz.logiclane.online/)  
📦 **GitHub**: [https://github.com/PankajKumar-11/BharatBiz](https://github.com/PankajKumar-11/BharatBiz)
