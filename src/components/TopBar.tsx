import React from 'react';
import { Lock, Unlock, Play, RotateCcw, RotateCw, Download, Upload, Trash2, Sun, Moon, Layers } from 'lucide-react';
import { usePipelineStore } from '../store/pipelineStore';
import { PresetLoader } from './PresetLoader';

export function TopBar() {
  const {
    plaintext, setPlaintext, mode, setMode, nodes, runPipeline,
    undo, redo, clearPipeline, past, future, theme, toggleTheme,
    exportJSON, importJSON
  } = usePipelineStore();

  const canRun = nodes.length >= 3;

  return (
    <header className="topbar glass-panel" style={{ borderTop: 'none', borderLeft: 'none', borderRight: 'none', borderRadius: '0 0 0 0' }}>
      {/* Brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginRight: 16 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: 'linear-gradient(135deg, var(--accent-base), var(--accent-alt))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 16px var(--accent-glow), inset 0 1px 0 rgba(255,255,255,0.2)',
        }}>
          <Layers size={20} color="#fff" />
        </div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1, color: 'var(--text-primary)' }}>
            CipherStack
          </div>
          <div style={{ fontSize: 10, color: 'var(--accent-light)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 2, fontWeight: 600 }}>
            Cascade Engine
          </div>
        </div>
      </div>

      <div style={{ width: 1, height: 24, background: 'var(--glass-border)', flexShrink: 0 }} />

      {/* Main Bar controls */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 12 }}>
        <label style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {mode === 'encrypt' ? 'Plaintext' : 'Ciphertext'}
        </label>
        <div style={{ flex: 1, maxWidth: 460 }}>
          <input
            className="cs-input"
            value={plaintext}
            onChange={(e) => setPlaintext(e.target.value)}
            placeholder={mode === 'encrypt' ? 'Enter data to process…' : 'Enter ciphertext…'}
          />
        </div>
      </div>

      {/* Toggle */}
      <div style={{
        display: 'flex', alignItems: 'center',
        background: 'rgba(0,0,0,0.3)',
        borderRadius: 10,
        padding: 4,
        gap: 2,
        boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.2)',
        border: '1px solid rgba(255,255,255,0.05)'
      }}>
        <button
          onClick={() => setMode('encrypt')}
          className="cs-btn cs-btn-sm"
          style={{
            background: mode === 'encrypt' ? 'var(--surface-bg)' : 'transparent',
            color: mode === 'encrypt' ? 'var(--text-primary)' : 'var(--text-secondary)',
            boxShadow: mode === 'encrypt' ? '0 2px 8px rgba(0,0,0,0.2)' : 'none',
          }}
        >
          <Lock size={13} style={{ color: mode === 'encrypt' ? 'var(--accent-light)' : 'inherit' }} /> Encrypt
        </button>
        <button
          onClick={() => setMode('decrypt')}
          className="cs-btn cs-btn-sm"
          style={{
            background: mode === 'decrypt' ? 'var(--surface-bg)' : 'transparent',
            color: mode === 'decrypt' ? 'var(--text-primary)' : 'var(--text-secondary)',
            boxShadow: mode === 'decrypt' ? '0 2px 8px rgba(0,0,0,0.2)' : 'none',
          }}
        >
          <Unlock size={13} style={{ color: mode === 'decrypt' ? 'var(--success-base)' : 'inherit' }} /> Decrypt
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
        <button
          className={`cs-btn ${mode === 'encrypt' ? 'cs-btn-primary' : 'cs-btn-success'} ${canRun ? 'animate-pulse-glow' : ''}`}
          onClick={runPipeline}
          disabled={!canRun}
          style={{ padding: '8px 24px', fontSize: 13, letterSpacing: '0.02em', flexShrink: 0, opacity: canRun ? 1 : 0.4 }}
        >
          <Play size={14} fill="currentColor" />
          Execute {mode === 'encrypt' ? 'Encryption' : 'Decryption'}
        </button>
        {!canRun && (
          <div style={{ fontSize: 10, color: 'var(--error-base)', fontWeight: 600, letterSpacing: '0.05em' }}>
            ⚠ Requires at least 3 nodes
          </div>
        )}
      </div>

      <div style={{ width: 1, height: 24, background: 'var(--glass-border)', flexShrink: 0, margin: '0 4px' }} />

      <PresetLoader />

      <div style={{ display: 'flex', gap: 4 }}>
        <button className="cs-btn cs-btn-ghost cs-btn-sm" onClick={undo} disabled={past.length === 0} title="Undo (Cmd+Z)"><RotateCcw size={14} /></button>
        <button className="cs-btn cs-btn-ghost cs-btn-sm" onClick={redo} disabled={future.length === 0} title="Redo (Cmd+Y)"><RotateCw size={14} /></button>
        <button className="cs-btn cs-btn-ghost cs-btn-sm" onClick={() => document.getElementById('import-file')?.click()} title="Import JSON"><Upload size={14} /></button>
        <input id="import-file" type="file" accept=".json" style={{ display: 'none' }} onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) { file.text().then(importJSON); }
          e.target.value = '';
        }} />
        <button className="cs-btn cs-btn-ghost cs-btn-sm" onClick={() => {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([exportJSON()], { type: 'application/json' }));
          a.download = 'cipherstack.json';
          a.click();
        }} title="Export JSON"><Download size={14} /></button>
        <button className="cs-btn cs-btn-ghost cs-btn-sm cs-btn-danger" onClick={clearPipeline} title="Clear Pipeline"><Trash2 size={14} /></button>
      </div>
    </header>
  );
}
