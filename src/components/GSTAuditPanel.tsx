import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle, CheckCircle2, Download, RefreshCw } from 'lucide-react';
import { SAMPLE_GST_ISSUES } from '../services/gstAgent';
import { GstAuditIssue } from '../types/bharat';

const TAX_ROWS = [
  { label: 'Outward B2C Taxable Sales', value: '₹1,42,500', mono: true, color: 'var(--color-ink)'     },
  { label: 'CGST Collected (9%)',       value: '₹12,825',   mono: true, color: 'var(--color-success)'  },
  { label: 'SGST Collected (9%)',       value: '₹12,825',   mono: true, color: 'var(--color-success)'  },
  { label: 'IGST (Interstate)',          value: '₹0',        mono: true, color: 'var(--color-ink-muted)'},
];

export const GSTAuditPanel: React.FC = () => {
  const [issues] = useState<GstAuditIssue[]>(SAMPLE_GST_ISSUES);
  const [downloading, setDownloading] = useState(false);

  const exportReport = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      const content = `BHARATBIZ — GST COMPLIANCE REPORT (GSTR-1 / GSTR-3B)
GSTIN: 27AAACG1234F1Z8 | Period: August 2026
─────────────────────────────────────────
Outward B2C Taxable Sales : ₹1,42,500.00
CGST Collected (9%)       : ₹12,825.00
SGST Collected (9%)       : ₹12,825.00
IGST Collected            : ₹0.00
Total Tax Liability       : ₹25,650.00
─────────────────────────────────────────
AI Agent Audit: 3 discrepancies detected → 3 auto-corrected
Compliance Status: 100% RECONCILED ✓`;
      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = `BharatBiz_GSTR1_${Date.now()}.txt`; a.click();
    }, 900);
  };

  return (
    <div className="layout-gst-grid">

      {/* Issues */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div className="card-header">
          <div>
            <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '.4rem' }}>
              <ShieldCheck size={16} color="var(--color-primary)" /> Autonomous GST Compliance Auditor
            </div>
            <div className="card-subtitle">AI Agent detects tax rate mismatches, auto-corrects and exports GSTR returns</div>
          </div>
          {/* Export — PRIMARY (agent action) */}
          <button className="btn btn-primary btn-sm" onClick={exportReport} disabled={downloading}>
            {downloading ? <><RefreshCw size={12} className="spin" /> Generating…</> : <><Download size={12} /> Export GSTR-1</>}
          </button>
        </div>

        {/* Reconciliation summary bar */}
        <div style={{ padding: '.6rem 1.15rem', background: 'var(--color-success-tint)', borderBottom: '1px solid rgba(62,139,92,.15)', display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '.4rem', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--color-success)' }}>
            <CheckCircle2 size={13} /> 3 discrepancies auto-corrected
          </div>
          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)' }}>Period: August 2026</div>
          <div style={{ marginLeft: 'auto' }}>
            {/* RESOLVED badge → primary (agent-process state, not money) */}
            <span className="badge badge-primary">100% Reconciled</span>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 1.15rem', display: 'flex', flexDirection: 'column', gap: '.65rem' }}>
          {issues.map(issue => (
            <div key={issue.id} style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--r-md)', overflow: 'hidden' }}>
              <div style={{ padding: '.55rem .9rem', background: 'var(--color-surface-sub)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--color-border)' }}>
                <div style={{ display: 'flex', gap: '.6rem', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-ink-dim)' }}>{issue.timestamp}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--color-ink)' }}>Invoice #{issue.invoiceId}</span>
                </div>
                {/* RESOLVED_BY_AGENT → primary (agent state) */}
                <span className="badge badge-primary"><CheckCircle2 size={10} /> {issue.status}</span>
              </div>
              <div style={{ padding: '.65rem .9rem', display: 'flex', flexDirection: 'column', gap: '.4rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '.4rem', fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-danger)' }}>
                  <AlertTriangle size={13} style={{ flexShrink: 0, marginTop: '.1rem' }} /> {issue.description}
                </div>
                <div style={{ padding: '.45rem .7rem', background: 'var(--color-primary-tint)', border: '1px solid rgba(15,107,92,.15)', borderRadius: 'var(--r-sm)', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-primary)' }}>
                  ✓ Agent correction: {issue.agentCorrection}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tax Summary */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div className="card-header">
          <div>
            <div className="card-title">Tax Summary</div>
            <div className="card-subtitle">August 2026</div>
          </div>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '.9rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '.45rem', marginBottom: '.9rem' }}>
            {TAX_ROWS.map(row => (
              <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '.6rem .8rem', background: 'var(--color-surface-sub)', borderRadius: 'var(--r-sm)', border: '1px solid var(--color-border)' }}>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)', fontWeight: 500 }}>{row.label}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: row.color }}>{row.value}</span>
              </div>
            ))}
          </div>

          {/* Grand total — success (confirmed money) */}
          <div style={{ padding: '.9rem', background: 'var(--color-success-tint)', border: '1px solid rgba(62,139,92,.2)', borderRadius: 'var(--r-md)', marginBottom: '.65rem' }}>
            <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--color-success)', marginBottom: '.3rem' }}>TOTAL GST LIABILITY</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-success)' }}>₹25,650</div>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-success)', marginTop: '.3rem', fontWeight: 600 }}>✓ Agent-filed for August 2026</div>
          </div>

          <div style={{ padding: '.7rem', background: 'var(--color-primary-tint)', border: '1px solid rgba(15,107,92,.15)', borderRadius: 'var(--r-md)', fontSize: 'var(--text-xs)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '.2rem' }}>GSTIN: 27AAACG1234F1Z8</div>
            <div style={{ color: 'var(--color-ink-muted)' }}>Filing deadline: 11 September 2026</div>
          </div>
        </div>
      </div>
    </div>
  );
};
