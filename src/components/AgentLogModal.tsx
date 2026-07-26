import React from 'react';
import { Terminal, X } from 'lucide-react';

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

interface AgentLogModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AgentLogModal: React.FC<AgentLogModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box" style={{ maxWidth: '520px' }}>
        <div className="modal-header">
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-ink)', display: 'flex', alignItems: 'center', gap: '.45rem' }}>
              <Terminal size={18} color="var(--color-primary)" /> Autonomous AI Agent Execution Log
            </h3>
            <p style={{ fontSize: '.78rem', color: 'var(--color-ink-muted)', marginTop: '.15rem' }}>
              Real-time execution activity from all 4 autonomous agents
            </p>
          </div>
          <button onClick={onClose} className="btn btn-ghost btn-sm"><X size={15} /></button>
        </div>

        <div className="modal-body" style={{ background: '#0E1B18', color: '#E2E8F0', padding: '1rem 1.25rem', maxHeight: '380px', overflowY: 'auto', fontFamily: 'var(--font-mono)', fontSize: '.75rem', display: 'flex', flexDirection: 'column', gap: '.65rem' }}>
          {INITIAL_LOGS.map(log => (
            <div key={log.id} style={{ borderBottom: '1px dashed rgba(255,255,255,.12)', paddingBottom: '.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94A3B8', marginBottom: '.2rem' }}>
                <span style={{ color: log.agentName.includes('GST') ? '#38BDF8' : log.agentName.includes('Reorder') ? '#FBBF24' : '#4ADE80', fontWeight: 700 }}>
                  🤖 {log.agentName}
                </span>
                <span>{log.timestamp}</span>
              </div>
              <div style={{ color: '#F1F5F9', lineHeight: 1.45 }}>{log.message}</div>
            </div>
          ))}
        </div>

        <div className="modal-footer">
          <button className="btn btn-primary" onClick={onClose}>Close Terminal</button>
        </div>
      </div>
    </div>
  );
};
