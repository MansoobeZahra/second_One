import React from 'react';
import type { CipherId, CipherConfig } from '../types';

export function ConfigFields({ cipherId, config, color, onUpdate }: { cipherId: CipherId; config: CipherConfig; color: string; onUpdate: (config: Partial<CipherConfig>) => void }) {
  const labelStyle: React.CSSProperties = {
    fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6, display: 'block'
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.style.borderColor = color;
    e.target.style.boxShadow = `0 0 0 3px ${color}30, inset 0 1px 2px rgba(0,0,0,0.2)`;
  };
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.style.borderColor = 'var(--surface-border)';
    e.target.style.boxShadow = 'none';
  };

  switch (cipherId) {
    case 'caesar': {
      const { shift = 3 } = config as { shift: number };
      return (
        <div>
          <label style={labelStyle}>Shift Offset</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <input type="number" className="cs-input" value={shift} onChange={(e) => onUpdate({ shift: parseInt(e.target.value) || 0 })} style={{ width: 100 }} onFocus={handleFocus} onBlur={handleBlur} min={-25} max={25} />
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{shift > 0 ? `+${shift}` : shift} rot</div>
          </div>
        </div>
      );
    }
    case 'xor': {
      return (
        <div>
          <label style={labelStyle}>XOR Key Stream</label>
          <input type="text" className="cs-input" value={(config as any).key || ''} onChange={(e) => onUpdate({ key: e.target.value })} placeholder="e.g. key" onFocus={handleFocus} onBlur={handleBlur} />
        </div>
      );
    }
    case 'vigenere': {
      return (
        <div>
          <label style={labelStyle}>Polyalphabetic Keyword</label>
          <input type="text" className="cs-input" value={(config as any).keyword || ''} onChange={(e) => onUpdate({ keyword: e.target.value })} placeholder="e.g. secret" onFocus={handleFocus} onBlur={handleBlur} />
        </div>
      );
    }
    case 'railFence': {
      return (
        <div>
          <label style={labelStyle}>Fence Depth (Rails)</label>
          <input type="number" className="cs-input" value={(config as any).rails || 3} min={2} max={20} onChange={(e) => onUpdate({ rails: Math.max(2, parseInt(e.target.value) || 2) })} style={{ width: 100 }} onFocus={handleFocus} onBlur={handleBlur} />
        </div>
      );
    }
    case 'substitution': {
      const { alphabet = 'zyxwvutsrqponmlkjihgfedcba' } = config as { alphabet: string };
      const isValid = /^[a-zA-Z]{26}$/.test(alphabet) && new Set(alphabet.toLowerCase()).size === 26;
      return (
        <div>
          <label style={labelStyle}>Substitution Alphabet</label>
          <input type="text" className="cs-input" value={alphabet} maxLength={26} onChange={(e) => onUpdate({ alphabet: e.target.value })} style={{ borderColor: !isValid && alphabet.length > 0 ? 'var(--error-base)' : undefined }} onFocus={handleFocus} onBlur={handleBlur} />
          <div style={{ marginTop: 6, fontSize: 10, color: isValid ? 'var(--success-base)' : 'var(--error-base)' }}>
            {isValid ? '26-char uniform map ready.' : 'Requires 26 unique A-Z characters.'}
          </div>
        </div>
      );
    }
    case 'columnar': {
      return (
        <div>
          <label style={labelStyle}>Column Ordering Keyword</label>
          <input type="text" className="cs-input" value={(config as any).keyword || ''} onChange={(e) => onUpdate({ keyword: e.target.value })} placeholder="e.g. cipher" onFocus={handleFocus} onBlur={handleBlur} />
        </div>
      );
    }
    default: return null;
  }
}
