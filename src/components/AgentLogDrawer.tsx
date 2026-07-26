import React, { useState, useEffect } from 'react';
import { Terminal, ChevronUp, ChevronDown, CheckCircle2, ShieldCheck, Sparkles, Camera, Mic } from 'lucide-react';

export interface AgentLogEntry {
  id: string;
  timestamp: string;
  agentName: 'GST Compliance Auditor' | 'Smart Reorder Agent' | 'Vision OCR Agent' | 'Vernacular Voice Agent';
  message: string;
  type: 'success' | 'info' | 'warning';
}

const INITIAL_LOGS: AgentLogEntry[] = [
  { id: 'log-1', timestamp: '20:18:42', agentName: 'GST Compliance Auditor', message: 'Scanned tax ledger — 3 HSN discrepancies auto-corrected (100% reconciled)', type: 'success' },
  { id: 'log-2', timestamp: '20:15:10', agentName: 'Smart Reorder Agent',     message: 'Stock below threshold: Generated 3 supplier POs & dispatched via WhatsApp', type: 'warning' },
  { id: 'log-3', timestamp: '20:12:05', agentName: 'Vision OCR Agent',        message: 'Parsed receipt photo — extracted 6 items with GST rate verification', type: 'info' },
  { id: 'log-4', timestamp: '20:05:30', agentName: 'Vernacular Voice Agent',   message: 'Voice command parsed (Hindi): "दो पैकेट आटा और तीन नमक जोड़ो"', type: 'info' },
];

export const AgentLogDrawer: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [logs] = useState<AgentLogEntry[]>(INITIAL_LOGS);

  return (
    <div style={{ position: 'fixed', bottom: 0, right: '2rem', zIndex: 150, width: '380px' }}>
      {/* Toggle Bar */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%',
          padding: '.5rem .85rem',
          background: 'var(--color-ink)',
          color: '#FFFFFF',
          borderTopLeftRadius: 'var(--r-md)',
          borderTopRightRadius: 'var(--r-md)',
          border: '1px solid rgba(255,255,255,.15)',
          borderBottom: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: 'var(--text-xs)',
          fontWeight: 700,
          cursor: 'pointer',
          boxShadow: 'var(--shadow-xl)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '.45rem' }}>
          <Terminal size={14} color="#4ade80" />
          <span>AI Agent Execution Log ({logs.length})</span>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ade80', animation: 'agent-pulse 1.5s infinite', display: 'inline-block' }} />
        </div>
        {isOpen ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
      </button>

      {/* Log Body */}
      {isOpen && (
        <div
          className="fade-in"
          style={{
            background: '#0E1B18',
            color: '#E2E8F0',
            border: '1px solid rgba(255,255,255,.15)',
            borderTop: 'none',
            padding: '.75rem',
            maxHeight: '260px',
            overflowY: 'auto',
            fontFamily: 'var(--font-mono)',
            fontSize: '.7rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '.5rem',
            boxShadow: 'var(--shadow-xl)',
          }}
        >
          {logs.map(log => (
            <div key={log.id} style={{ borderBottom: '1px dashed rgba(255,255,255,.1)', paddingBottom: '.4rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94A3B8', marginBottom: '.15rem' }}>
                <span style={{ color: log.agentName.includes('GST') ? '#38BDF8' : log.agentName.includes('Reorder') ? '#FBBF24' : '#4ADE80', fontWeight: 700 }}>
                  🤖 {log.agentName}
                </span>
                <span>{log.timestamp}</span>
              </div>
              <div style={{ color: '#F1F5F9', lineHeight: 1.4 }}>{log.message}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
