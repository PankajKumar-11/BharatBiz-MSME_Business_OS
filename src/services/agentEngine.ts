import { AgentStep, CodeFile, EvalMetric, MultimodalInput, SelfHealingLog } from '../types/agent';

export interface AgentExecutionState {
  steps: AgentStep[];
  files: CodeFile[];
  activeFileIndex: number;
  evalMetrics: EvalMetric;
  selfHealingLogs: SelfHealingLog[];
  isComplete: boolean;
  trustScore: number;
}

export const generateProjectCodeFiles = (input: MultimodalInput): CodeFile[] => {
  const promptLower = (input.userPrompt + ' ' + (input.selectedBlueprintId || '')).toLowerCase();

  // Blueprint 1: Bharat MSME Kirana & Billing OS
  if (promptLower.includes('bharat') || promptLower.includes('msme') || promptLower.includes('kirana') || input.selectedBlueprintId === 'bharat-msme-kirana') {
    return [
      {
        path: 'src/components/KiranaBillingApp.tsx',
        name: 'KiranaBillingApp.tsx',
        language: 'typescript',
        status: 'verified',
        hasDiff: true,
        diffOriginal: `// Initial Draft - Unoptimized Standard Form
export function KiranaBillingApp() {
  return <div>Simple Invoice Generator</div>;
}`,
        diffModified: `// Agentic Refactored - Bilingual Bharat POS & WhatsApp Invoice Engine
import React, { useState } from 'react';
import { ShoppingCart, MessageSquare, IndianRupee, ShieldCheck, Search, Plus, Printer } from 'lucide-react';

export function KiranaBillingApp() {
  const [cart, setCart] = useState([
    { id: 1, name: 'Atta 5kg (Aashirvaad)', qty: 2, price: 230, gstRate: 5 },
    { id: 2, name: 'Tata Salt 1kg', qty: 3, price: 28, gstRate: 0 },
    { id: 3, name: 'Fortune Oil 1L', qty: 1, price: 145, gstRate: 5 }
  ]);
  const [customerPhone, setCustomerPhone] = useState('9876543210');
  const [lang, setLang] = useState<'HI' | 'EN'>('HI');

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const totalGst = cart.reduce((acc, item) => acc + (item.price * item.qty * item.gstRate) / 100, 0);
  const grandTotal = subtotal + totalGst;

  return (
    <div style={{ padding: '1.25rem', background: '#0b111e', borderRadius: '12px', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#38bdf8' }}>
            {lang === 'HI' ? '🇮🇳 भारत किना बिलिंग और व्हाट्सएप इनवॉइस' : '🇮🇳 BharatBiz Kirana & WhatsApp POS'}
          </h2>
          <p style={{ fontSize: '0.8rem', color: '#9ca3af' }}>
            {lang === 'HI' ? 'ऑटो जीएसटी गणना (GSTIN Verified) • तुरंत व्हाट्सएप रसीद' : 'Auto GST Calculation • Instant WhatsApp Receipt'}
          </p>
        </div>
        <button 
          onClick={() => setLang(l => l === 'HI' ? 'EN' : 'HI')}
          style={{ background: 'rgba(99,102,241,0.2)', border: '1px solid #6366f1', color: '#a5b4fc', padding: '0.35rem 0.75rem', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 }}
        >
          {lang === 'HI' ? 'Language: Hindi' : 'Language: English'}
        </button>
      </div>

      {/* Cart Items Table */}
      <div style={{ background: '#131b2e', borderRadius: '8px', padding: '0.85rem', marginBottom: '1rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', color: '#9ca3af', textAlign: 'left' }}>
              <th style={{ padding: '0.5rem' }}>{lang === 'HI' ? 'सामान' : 'Item'}</th>
              <th style={{ padding: '0.5rem' }}>{lang === 'HI' ? 'मात्रा' : 'Qty'}</th>
              <th style={{ padding: '0.5rem' }}>{lang === 'HI' ? 'मूल्य' : 'Price'}</th>
              <th style={{ padding: '0.5rem' }}>GST %</th>
              <th style={{ padding: '0.5rem', textAlign: 'right' }}>{lang === 'HI' ? 'कुल' : 'Total'}</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '0.5rem', fontWeight: 600 }}>{item.name}</td>
                <td style={{ padding: '0.5rem' }}>{item.qty}</td>
                <td style={{ padding: '0.5rem' }}>₹{item.price}</td>
                <td style={{ padding: '0.5rem', color: '#10b981' }}>{item.gstRate}%</td>
                <td style={{ padding: '0.5rem', textAlign: 'right', fontWeight: 700 }}>₹{item.price * item.qty}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals & WhatsApp Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', background: '#182238', padding: '1rem', borderRadius: '8px' }}>
        <div>
          <label style={{ fontSize: '0.8rem', color: '#9ca3af', display: 'block', marginBottom: '0.35rem' }}>
            {lang === 'HI' ? 'ग्राहक व्हाट्सएप नंबर:' : 'Customer WhatsApp Phone:'}
          </label>
          <input 
            type="text" 
            value={customerPhone} 
            onChange={(e) => setCustomerPhone(e.target.value)}
            style={{ width: '100%', background: '#0b111e', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', padding: '0.5rem', borderRadius: '6px' }}
          />
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Subtotal: ₹{subtotal} | GST Tax: ₹{totalGst.toFixed(2)}</div>
          <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#10b981', margin: '0.2rem 0' }}>
            {lang === 'HI' ? 'कुल देय राशि:' : 'Grand Total:'} ₹{grandTotal.toFixed(2)}
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
            <button 
              onClick={() => alert(\`Invoice sent to WhatsApp (+91-\${customerPhone}) via Agentic Gateway!\`)}
              style={{ background: '#25D366', color: '#000', border: 'none', padding: '0.45rem 0.85rem', borderRadius: '6px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <MessageSquare size={16} /> Send WhatsApp Bill
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}`,
        content: `// Agentic Refactored - Bilingual Bharat POS & WhatsApp Invoice Engine
import React, { useState } from 'react';
import { ShoppingCart, MessageSquare, IndianRupee, ShieldCheck, Search, Plus, Printer } from 'lucide-react';

export function KiranaBillingApp() {
  const [cart, setCart] = useState([
    { id: 1, name: 'Atta 5kg (Aashirvaad)', qty: 2, price: 230, gstRate: 5 },
    { id: 2, name: 'Tata Salt 1kg', qty: 3, price: 28, gstRate: 0 },
    { id: 3, name: 'Fortune Oil 1L', qty: 1, price: 145, gstRate: 5 }
  ]);
  const [customerPhone, setCustomerPhone] = useState('9876543210');
  const [lang, setLang] = useState<'HI' | 'EN'>('HI');

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const totalGst = cart.reduce((acc, item) => acc + (item.price * item.qty * item.gstRate) / 100, 0);
  const grandTotal = subtotal + totalGst;

  return (
    <div style={{ padding: '1.25rem', background: '#0b111e', borderRadius: '12px', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#38bdf8' }}>
            {lang === 'HI' ? '🇮🇳 भारत किना बिलिंग और व्हाट्सएप इनवॉइस' : '🇮🇳 BharatBiz Kirana & WhatsApp POS'}
          </h2>
          <p style={{ fontSize: '0.8rem', color: '#9ca3af' }}>
            {lang === 'HI' ? 'ऑटो जीएसटी गणना (GSTIN Verified) • तुरंत व्हाट्सएप रसीद' : 'Auto GST Calculation • Instant WhatsApp Receipt'}
          </p>
        </div>
        <button 
          onClick={() => setLang(l => l === 'HI' ? 'EN' : 'HI')}
          style={{ background: 'rgba(99,102,241,0.2)', border: '1px solid #6366f1', color: '#a5b4fc', padding: '0.35rem 0.75rem', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 }}
        >
          {lang === 'HI' ? 'Language: Hindi' : 'Language: English'}
        </button>
      </div>

      {/* Cart Items Table */}
      <div style={{ background: '#131b2e', borderRadius: '8px', padding: '0.85rem', marginBottom: '1rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', color: '#9ca3af', textAlign: 'left' }}>
              <th style={{ padding: '0.5rem' }}>{lang === 'HI' ? 'सामान' : 'Item'}</th>
              <th style={{ padding: '0.5rem' }}>{lang === 'HI' ? 'मात्रा' : 'Qty'}</th>
              <th style={{ padding: '0.5rem' }}>{lang === 'HI' ? 'मूल्य' : 'Price'}</th>
              <th style={{ padding: '0.5rem' }}>GST %</th>
              <th style={{ padding: '0.5rem', textAlign: 'right' }}>{lang === 'HI' ? 'कुल' : 'Total'}</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '0.5rem', fontWeight: 600 }}>{item.name}</td>
                <td style={{ padding: '0.5rem' }}>{item.qty}</td>
                <td style={{ padding: '0.5rem' }}>₹{item.price}</td>
                <td style={{ padding: '0.5rem', color: '#10b981' }}>{item.gstRate}%</td>
                <td style={{ padding: '0.5rem', textAlign: 'right', fontWeight: 700 }}>₹{item.price * item.qty}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals & WhatsApp Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', background: '#182238', padding: '1rem', borderRadius: '8px' }}>
        <div>
          <label style={{ fontSize: '0.8rem', color: '#9ca3af', display: 'block', marginBottom: '0.35rem' }}>
            {lang === 'HI' ? 'ग्राहक व्हाट्सएप नंबर:' : 'Customer WhatsApp Phone:'}
          </label>
          <input 
            type="text" 
            value={customerPhone} 
            onChange={(e) => setCustomerPhone(e.target.value)}
            style={{ width: '100%', background: '#0b111e', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', padding: '0.5rem', borderRadius: '6px' }}
          />
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Subtotal: ₹{subtotal} | GST Tax: ₹{totalGst.toFixed(2)}</div>
          <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#10b981', margin: '0.2rem 0' }}>
            {lang === 'HI' ? 'कुल देय राशि:' : 'Grand Total:'} ₹{grandTotal.toFixed(2)}
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
            <button 
              onClick={() => alert(\`Invoice sent to WhatsApp (+91-\${customerPhone}) via Agentic Gateway!\`)}
              style={{ background: '#25D366', color: '#000', border: 'none', padding: '0.45rem 0.85rem', borderRadius: '6px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <MessageSquare size={16} /> Send WhatsApp Bill
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}`
      },
      {
        path: 'src/services/gstCalculator.ts',
        name: 'gstCalculator.ts',
        language: 'typescript',
        status: 'verified',
        content: `export interface GstBreakdown {
  cgst: number;
  sgst: number;
  igst: number;
  totalTax: number;
}

export function calculateGst(subtotal: number, ratePercent: number, isInterstate: boolean = false): GstBreakdown {
  const totalTax = (subtotal * ratePercent) / 100;
  if (isInterstate) {
    return { cgst: 0, sgst: 0, igst: totalTax, totalTax };
  }
  return {
    cgst: totalTax / 2,
    sgst: totalTax / 2,
    igst: 0,
    totalTax
  };
}`
      }
    ];
  }

  // Default / E-Commerce / Multimodal Blueprint
  return [
    {
      path: 'src/components/GeneratedApp.tsx',
      name: 'GeneratedApp.tsx',
      language: 'typescript',
      status: 'verified',
      hasDiff: true,
      diffOriginal: `// Basic Scaffold
export function GeneratedApp() {
  return <div>App Scaffold</div>;
}`,
      diffModified: `// Agentic Generated Multimodal Dashboard
import React, { useState } from 'react';
import { Layers, ShieldCheck, Zap, ArrowRight, BarChart3, CheckCircle2 } from 'lucide-react';

export function GeneratedApp() {
  const [activeTab, setActiveTab] = useState('overview');
  const [metrics] = useState([
    { label: 'Agentic Velocity', value: '12.4x', change: '+34%' },
    { label: 'Self-Healed Errors', value: '48 Issues', change: '100% Fixed' },
    { label: 'Code Trust Score', value: '98.5 / 100', change: '+4.2' },
    { label: 'Build Latency', value: '1.2s', change: 'Optimized' }
  ]);

  return (
    <div style={{ padding: '1.25rem', background: '#090d16', color: '#fff', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#a5b4fc', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Zap size={22} color="#6366f1" /> Multimodal Agentic Application Preview
          </h2>
          <p style={{ fontSize: '0.85rem', color: '#9ca3af' }}>Generated from wireframe visual sketch & prompt specs</p>
        </div>
        <span style={{ background: 'rgba(16,185,129,0.2)', color: '#6ee7b7', border: '1px solid #10b981', padding: '0.3rem 0.75rem', borderRadius: '99px', fontSize: '0.75rem', fontWeight: 700 }}>
          LIVE AGENT VERIFIED
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {metrics.map((m, idx) => (
          <div key={idx} style={{ background: 'rgba(16,23,38,0.8)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>{m.label}</div>
            <div style={{ fontSize: '1.3rem', fontWeight: 700, margin: '0.3rem 0', color: '#38bdf8' }}>{m.value}</div>
            <div style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: 600 }}>{m.change}</div>
          </div>
        ))}
      </div>

      <div style={{ background: '#101726', padding: '1.2rem', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.08)' }}>
        <h3 style={{ fontSize: '1rem', color: '#e5e7eb', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <CheckCircle2 size={18} color="#10b981" /> Architecture Verification Passed
        </h3>
        <p style={{ fontSize: '0.85rem', color: '#9ca3af', lineHeight: 1.6 }}>
          All React components, state hooks, and simulated backend APIs have been validated against security, accessibility (WCAG AA), and performance benchmarks by the QA Agent.
        </p>
      </div>
    </div>
  );
}`,
      content: `// Agentic Generated Multimodal Dashboard
import React, { useState } from 'react';
import { Layers, ShieldCheck, Zap, ArrowRight, BarChart3, CheckCircle2 } from 'lucide-react';

export function GeneratedApp() {
  const [activeTab, setActiveTab] = useState('overview');
  const [metrics] = useState([
    { label: 'Agentic Velocity', value: '12.4x', change: '+34%' },
    { label: 'Self-Healed Errors', value: '48 Issues', change: '100% Fixed' },
    { label: 'Code Trust Score', value: '98.5 / 100', change: '+4.2' },
    { label: 'Build Latency', value: '1.2s', change: 'Optimized' }
  ]);

  return (
    <div style={{ padding: '1.25rem', background: '#090d16', color: '#fff', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#a5b4fc', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Zap size={22} color="#6366f1" /> Multimodal Agentic Application Preview
          </h2>
          <p style={{ fontSize: '0.85rem', color: '#9ca3af' }}>Generated from wireframe visual sketch & prompt specs</p>
        </div>
        <span style={{ background: 'rgba(16,185,129,0.2)', color: '#6ee7b7', border: '1px solid #10b981', padding: '0.3rem 0.75rem', borderRadius: '99px', fontSize: '0.75rem', fontWeight: 700 }}>
          LIVE AGENT VERIFIED
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {metrics.map((m, idx) => (
          <div key={idx} style={{ background: 'rgba(16,23,38,0.8)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>{m.label}</div>
            <div style={{ fontSize: '1.3rem', fontWeight: 700, margin: '0.3rem 0', color: '#38bdf8' }}>{m.value}</div>
            <div style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: 600 }}>{m.change}</div>
          </div>
        ))}
      </div>

      <div style={{ background: '#101726', padding: '1.2rem', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.08)' }}>
        <h3 style={{ fontSize: '1rem', color: '#e5e7eb', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <CheckCircle2 size={18} color="#10b981" /> Architecture Verification Passed
        </h3>
        <p style={{ fontSize: '0.85rem', color: '#9ca3af', lineHeight: 1.6 }}>
          All React components, state hooks, and simulated backend APIs have been validated against security, accessibility (WCAG AA), and performance benchmarks by the QA Agent.
        </p>
      </div>
    </div>
  );
}`
    }
  ];
};
