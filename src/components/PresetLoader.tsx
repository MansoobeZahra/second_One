import React, { useState } from 'react';
import { ChevronDown, Zap } from 'lucide-react';
import { PRESETS } from '../store/pipelineStore';
import { usePipelineStore } from '../store/pipelineStore';

export function PresetLoader() {
  const { loadPreset, setPlaintext } = usePipelineStore();
  const [open, setOpen] = useState(false);

  const PRESET_PLAINTEXTS = [
    'hello world',
    'CipherStack 2026! @VYRO',
    'The quick brown fox jumps over the lazy dog',
    'Amna from Islamabad',
    'Hello, World! 12345 #special@chars',
  ];

  return (
    <div style={{ position: 'relative' }}>
      <button className="cs-btn cs-btn-ghost cs-btn-sm glass-card" onClick={() => setOpen(!open)} style={{ gap: 6, padding: '8px 12px' }}>
        <Zap size={14} color="var(--warning-base)" fill="currentColor" />
        <span style={{ fontSize: 13, letterSpacing: '0.02em', color: 'var(--text-primary)' }}>Presets</span>
        <ChevronDown size={14} style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', color: 'var(--text-muted)' }} />
      </button>

      {open && (
        <>
          <div style={{ position: 'fixed', inset: 0, zIndex: 40 }} onClick={() => setOpen(false)} />
          <div className="glass-panel animate-fade-in" style={{
            position: 'absolute', top: 'calc(100% + 8px)', right: 0, zIndex: 50,
            width: 320, borderRadius: 12, overflow: 'hidden'
          }}>
            <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.02)' }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Load Test Environment</div>
            </div>
            {PRESETS.map((preset, i) => (
              <button
                key={preset.name}
                onClick={() => { loadPreset(preset); setPlaintext(PRESET_PLAINTEXTS[i]); setOpen(false); }}
                style={{
                  width: '100%', textAlign: 'left', padding: '12px 16px',
                  background: 'transparent', border: 'none', borderBottom: i < PRESETS.length - 1 ? '1px solid var(--glass-border)' : 'none',
                  cursor: 'pointer', transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'var(--glass-hover)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--text-primary)', marginBottom: 4 }}>{preset.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 8 }}>{preset.description}</div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'mono' }}>$ {PRESET_PLAINTEXTS[i]}</div>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
