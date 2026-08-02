# BharatBiz AI 🇮🇳

[![Live Demo](https://img.shields.io/badge/🌐%20Live%20App-bharatbiz.logiclane.online-0F6B5C?style=for-the-badge)](https://bharatbiz.logiclane.online/)
[![GitHub](https://img.shields.io/badge/GitHub-PankajKumar--11%2FBharatBiz-181717?style=for-the-badge&logo=github)](https://github.com/PankajKumar-11/BharatBiz)
[![Track](https://img.shields.io/badge/Track%206-AI%20Agents%20for%20Bharat's%20Businesses-orange?style=for-the-badge)](https://bharatbiz.logiclane.online/)

**🔗 Live App**: [https://bharatbiz.logiclane.online](https://bharatbiz.logiclane.online/)

> An AI-powered Business OS built for India's 63 million Kirana stores and MSMEs. Handles billing, inventory, GST compliance, and Udhaar — all in the browser, in Hindi and English.

---

## The Problem

Running a small shop in India is surprisingly hard on the paperwork side. Most Kirana owners I know still do billing on paper or a basic Excel sheet. GST calculation is manual, errors happen, and tax notices follow. WhatsApp is how they talk to customers daily — but no billing tool connects to it natively. Stock runs out because reorders happen only when shelves are actually empty, not before.

I built BharatBiz to fix exactly this.

---

## What It Does

**Counter POS** — Add items to a bill, GST is calculated automatically per HSN code (CGST + SGST for intra-state, IGST for inter-state). One-click checkout sends a WhatsApp GST invoice or prints an 80mm thermal receipt. A dynamic UPI QR code is generated for the exact grand total.

**Voice Billing** — Tap the mic and speak in Hindi or Hinglish. *"दो आटा और तीन नमक"* gets matched to catalog items and added to the bill using the browser's Web Speech API. No external API needed.

**Receipt OCR Scanner** — Upload a photo of any bill. The Vision AI agent extracts item names, quantities, prices, and GST rates and loads them directly into the active bill.

**GST Compliance Auditor** — An autonomous agent runs through the tax ledger, flags HSN mismatches, IGST vs CGST/SGST errors, and missing codes. It auto-corrects what it can and marks low-confidence rows for manual review. GSTR-1 export in one click.

**Smart Inventory & Reorder Agent** — Monitors stock levels in real time against configured thresholds. When stock drops low, the agent generates a Supplier Purchase Order and dispatches it via WhatsApp.

**Udhaar Ledger** — Track customer credit with overdue status badges. Send a Hindi WhatsApp payment reminder with one tap.

**Sales Analytics** — Daily revenue breakdown by payment mode (UPI, Cash, Udhaar), top-selling items, and net margins.

---

## Tech Stack

| | |
|---|---|
| Framework | React 18 + TypeScript |
| Build | Vite 5 |
| Styling | Vanilla CSS with custom design tokens |
| Icons | Lucide React |
| Speech | Web Speech API (SpeechRecognition) |
| Audio | Web Audio API (synthesised beep/chime) |
| State | React Hooks + LocalStorage persistence |
| Fonts | Space Grotesk + Inter (Google Fonts) |

Everything runs in the browser. No server, no database, no API keys required for the core flow.

---

## Project Structure

```
src/
├── App.tsx
├── index.css
├── data/
│   └── inventoryData.ts
├── components/
│   ├── Sidebar.tsx
│   ├── Topbar.tsx
│   ├── POSBilling.tsx
│   ├── InventoryManager.tsx
│   ├── GSTAuditPanel.tsx
│   ├── AnalyticsOverview.tsx
│   ├── UdhaarLedger.tsx
│   ├── ReceiptScanner.tsx
│   ├── VoiceBillingModal.tsx
│   ├── UpiQrModal.tsx
│   ├── PrintReceiptModal.tsx
│   ├── RecentBillsModal.tsx
│   ├── AddItemModal.tsx
│   ├── SettingsModal.tsx
│   ├── HelpModal.tsx
│   ├── AgentLogModal.tsx
│   ├── NotificationsModal.tsx
│   └── ToastManager.tsx
├── services/
│   ├── gstAgent.ts
│   ├── ocrScanner.ts
│   └── voiceAssistant.ts
├── utils/
│   ├── soundEffects.ts
│   └── exportUtils.ts
└── types/
    └── bharat.ts
```

---

## Running Locally

```bash
git clone https://github.com/PankajKumar-11/BharatBiz.git
cd BharatBiz
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

---

## Quick Walkthrough

1. **POS** — Click items in the catalog → quantities update, GST calculates live → Checkout via WhatsApp or Print
2. **Voice** — Click the Mic button → speak an order in Hindi → items appear in the bill
3. **OCR** — Click Scan → upload a receipt photo → AI extracts line items
4. **GST Audit** — Switch to GST Audit tab → Run audit → see flagged mismatches + auto-corrections
5. **Inventory** — Switch to Smart Inventory → click Reorder Agent → supplier POs dispatched via WhatsApp
6. **Udhaar** — Open Udhaar Ledger → send Hindi payment reminder to any credit customer

---

## Why It Matters

- Over 63 million MSMEs and Kirana stores in India have no proper digital GST compliance tool
- ₹2.4 lakh crore in GST penalties were issued to small businesses in FY2025
- 70% of small business communication in India happens on WhatsApp — BharatBiz meets them there
- Hindi-first design removes the language barrier that keeps Tier-2 and Tier-3 city merchants excluded from digital tools

---

## Author

Built by **Pankaj Kumar**

🔗 [https://bharatbiz.logiclane.online](https://bharatbiz.logiclane.online/) · 📦 [GitHub](https://github.com/PankajKumar-11/BharatBiz)
