import React from 'react';
import { Plus, Info, Layers } from 'lucide-react';
import { CIPHER_LIBRARY } from '../ciphers';
import { usePipelineStore } from '../store/pipelineStore';
import type { CipherId } from '../types';

export function Sidebar() {
  const addNode = usePipelineStore((s) => s.addNode);

  const configurable = CIPHER_LIBRARY.filter((c) => c.configurable);
  const extras = CIPHER_LIBRARY.filter((c) => !c.configurable);

  return (
    <aside className="sidebar glass-panel" style={{ borderRadius: '0 16px 16px 0', borderLeft: 'none' }}>
      <div style={{ padding: '4px 4px 12px' }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent-light)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>
          Cipher Library
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          Click to stack nodes in the pipeline.
        </div>
      </div>

      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '8px 4px 4px', display: 'flex', alignItems: 'center', gap: 6 }}>
        Configurable
      </div>
      {configurable.map((cipher) => (
        <CipherCard key={cipher.id} cipher={cipher} onAdd={addNode} />
      ))}

      <div style={{ height: 1, background: 'var(--glass-border)', margin: '12px 0' }} />

      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '4px 4px', display: 'flex', alignItems: 'center', gap: 6 }}>
        Bonus Ciphers
      </div>
      {extras.map((cipher) => (
        <CipherCard key={cipher.id} cipher={cipher} onAdd={addNode} bonus />
      ))}

      <div style={{ marginTop: 'auto', paddingTop: 16 }}>
        <div className="glass-card" style={{ padding: '12px', fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.6 }}>
          <div style={{ display: 'flex', gap: 6, alignItems: 'flex-start' }}>
            <Info size={14} style={{ flexShrink: 0, color: 'var(--accent-light)' }} />
            <span>Select <strong style={{ color: 'var(--text-primary)' }}>3 or more</strong> nodes to run the cascade.</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

function CipherCard({ cipher, onAdd, bonus }: { cipher: any, onAdd: any, bonus?: boolean }) {
  const colorHex = `var(--${cipher.color})`;
  return (
    <button
      className="glass-card"
      onClick={() => onAdd(cipher.id)}
      style={{
        width: '100%', textAlign: 'left',
        padding: '12px 14px',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        borderLeft: `3px solid transparent`,
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderLeftColor = colorHex;
        el.style.boxShadow = `0 4px 16px ${colorHex}30, inset 0 0 10px ${colorHex}10`;
        el.style.transform = 'translateY(-1px) translateX(2px)';
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderLeftColor = 'transparent';
        el.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
        el.style.transform = 'none';
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-primary)', marginBottom: 4 }}>
          {cipher.label}
        </div>
        <div style={{ color: colorHex, opacity: 0.8, transition: 'all 0.3s' }}>
          <Plus size={14} />
        </div>
      </div>
      <div style={{ fontSize: 11, color: 'var(--text-secondary)', lineHeight: 1.4 }}>
        {cipher.description}
      </div>
      {bonus && (
        <div style={{
          marginTop: 6,
          display: 'inline-block',
          fontSize: 9, fontWeight: 700, textTransform: 'uppercase',
          color: 'var(--warning-base)',
          background: 'rgba(245,158,11,0.1)',
          padding: '2px 6px', borderRadius: 4,
          letterSpacing: '0.05em'
        }}>
          BONUS
        </div>
      )}
    </button>
  );
}
