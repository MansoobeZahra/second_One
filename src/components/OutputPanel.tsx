import React, { useState } from 'react';
import { Copy, Check, Shield, Unlock, ArrowRight, AlertTriangle } from 'lucide-react';
import { usePipelineStore } from '../store/pipelineStore';

export function OutputPanel() {
  const { nodes, mode, hasRun, plaintext } = usePipelineStore();
  const [copied, setCopied] = useState(false);

  const canRun = nodes.length >= 3;

  const getOutput = (): string => {
    if (!hasRun || nodes.length === 0) return '';
    return mode === 'encrypt' ? nodes[nodes.length - 1]?.outputText ?? '' : nodes[0]?.outputText ?? '';
  };
  const output = getOutput();

  const handleCopy = async () => {
    if (!output) return;
    try { await navigator.clipboard.writeText(output); } catch { /* ignore */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="output-panel glass-panel" style={{ borderRadius: '16px 0 0 16px', borderRight: 'none', borderTop: 'none', borderBottom: 'none' }}>
      <div style={{ padding: '24px 20px', borderBottom: '1px solid var(--glass-border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          {mode === 'encrypt'
            ? <Shield size={18} color="var(--accent-light)" />
            : <Unlock size={18} color="var(--success-base)" />}
          <span style={{ fontWeight: 800, fontSize: 16, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
            {mode === 'encrypt' ? 'Encrypted Output' : 'Decrypted Output'}
          </span>
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
          {mode === 'encrypt' ? 'Final ciphertext from the end of the cascade.' : 'Recovered plaintext after cascade reversal.'}
        </div>
      </div>

      <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {!canRun && (
          <div style={{
            display: 'flex', alignItems: 'flex-start', gap: 10, padding: '12px 14px', borderRadius: 12,
            background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', color: 'var(--warning-base)', fontSize: 12.5, lineHeight: 1.5
          }}>
            <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>Add at least <strong>3 cipher nodes</strong> to your pipeline before executing.</span>
          </div>
        )}

        {/* Output Area */}
        <div className="glass-card" style={{
          flex: 1, maxHeight: 300, display: 'flex', flexDirection: 'column', overflow: 'hidden',
          borderColor: hasRun && output ? (mode === 'encrypt' ? 'var(--accent-glow)' : 'var(--success-glow)') : 'var(--surface-border)',
          boxShadow: hasRun && output ? `0 0 30px ${mode === 'encrypt' ? 'rgba(99,102,241,0.1)' : 'rgba(16,185,129,0.1)'}` : 'none'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid var(--surface-border)' }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Result Buffer</span>
            {output && (
              <button onClick={handleCopy} className="cs-btn cs-btn-sm cs-btn-ghost" style={{ color: copied ? 'var(--success-base)' : 'var(--text-primary)' }}>
                {copied ? <><Check size={13} /> Copied</> : <><Copy size={13} /> Copy</>}
              </button>
            )}
          </div>
          <div style={{
            padding: '16px 14px', flex: 1, overflowY: 'auto',
            fontFamily: "'JetBrains Mono', monospace", fontSize: 13, lineHeight: 1.8,
            color: hasRun && output ? (mode === 'encrypt' ? 'var(--accent-light)' : 'var(--success-base)') : 'var(--text-muted)'
          }}>
            {hasRun && output ? output : <span style={{ fontStyle: 'italic', opacity: 0.7 }}>{canRun ? 'Awaiting execution...' : 'Insufficient nodes.'}</span>}
          </div>
        </div>

        {/* Stats Grid */}
        {hasRun && output && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <StatBox label="I/O Bytes" value={`${plaintext.length} / ${output.length}`} />
            <StatBox label="Depth" value={nodes.length.toString()} />
            <StatBox label="Algorithm" value="Cascade" />
            <StatBox label="Status" value="Success" color="var(--success-base)" />
          </div>
        )}

        {/* Pipeline Diagram */}
        {hasRun && nodes.length > 0 && (
          <div className="glass-card" style={{ padding: '14px' }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: 'var(--text-muted)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Trace</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
              <div style={{ fontSize: 10, color: 'var(--text-secondary)', fontFamily: 'mono' }}>In</div>
              {(mode === 'encrypt' ? nodes : [...nodes].reverse()).map((node) => (
                <React.Fragment key={node.id}>
                  <ArrowRight size={12} color="var(--surface-border-hover)" />
                  <div style={{ fontSize: 11, fontWeight: 600, padding: '3px 8px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)', borderRadius: 6, color: 'var(--text-primary)' }}>
                    {node.cipherId}
                  </div>
                </React.Fragment>
              ))}
              <ArrowRight size={12} color="var(--surface-border-hover)" />
              <div style={{ fontSize: 10, color: 'var(--text-secondary)', fontFamily: 'mono' }}>Out</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StatBox({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div className="glass-card" style={{ padding: '12px', textAlign: 'center' }}>
      <div style={{ fontSize: 15, fontWeight: 800, color: color || 'var(--text-primary)', fontFamily: "'JetBrains Mono', monospace", marginBottom: 4 }}>
        {value}
      </div>
      <div style={{ fontSize: 10, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
        {label}
      </div>
    </div>
  );
}
