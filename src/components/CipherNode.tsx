import React, { useState } from 'react';
import { X, GripVertical, ChevronDown, ChevronUp, Copy, Check, AlertCircle } from 'lucide-react';
import type { PipelineNode } from '../types';
import { CIPHER_MAP } from '../ciphers';
import { usePipelineStore } from '../store/pipelineStore';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { ConfigFields } from './ConfigFields';

export function CipherNode({ node, index, mode }: { node: PipelineNode, index: number, mode: 'encrypt' | 'decrypt' }) {
  const { removeNode, updateConfig, hasRun } = usePipelineStore();
  const meta = CIPHER_MAP[node.cipherId];
  const color = `var(--${meta?.color ?? 'cipher-indigo'})`;

  const [expanded, setExpanded] = useState(true);
  const [copiedIn, setCopiedIn] = useState(false);
  const [copiedOut, setCopiedOut] = useState(false);

  // DnD sortable
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: node.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.7 : 1,
    zIndex: isDragging ? 50 : 1,
    position: 'relative' as const,
  };

  const copyText = async (text: string, setter: (v: boolean) => void) => {
    try { await navigator.clipboard.writeText(text); } catch { /* ignore */ }
    setter(true);
    setTimeout(() => setter(false), 1500);
  };

  return (
    <div ref={setNodeRef} style={style} className="animate-fade-in">
      <div className="glass-card" style={{
        borderColor: isDragging ? color : undefined,
        boxShadow: isDragging ? `0 16px 40px ${color}40, 0 0 0 1px ${color}` : undefined,
        overflow: 'hidden',
      }}>
        {/* Glow behind the card header */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 60, background: `linear-gradient(180deg, ${color}20, transparent)`, zIndex: 0, opacity: 0.6 }} />

        {/* Header */}
        <div style={{
          position: 'relative', zIndex: 1,
          padding: '12px 16px',
          display: 'flex', alignItems: 'center', gap: 12,
          borderBottom: expanded ? '1px solid var(--surface-border)' : 'none',
        }}>
          <div {...attributes} {...listeners} style={{ cursor: isDragging ? 'grabbing' : 'grab', color: 'var(--text-muted)', display: 'flex', touchAction: 'none' }}>
            <GripVertical size={16} />
          </div>

          <div style={{
            width: 26, height: 26, borderRadius: '8px',
            background: color,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 800, color: '#fff',
            flexShrink: 0, boxShadow: `0 0 12px ${color}80, inset 0 2px 4px rgba(255,255,255,0.4)`,
          }}>
            {index + 1}
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-primary)' }}>{meta?.label ?? node.cipherId}</div>
            <div style={{ fontSize: 10, color, fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginTop: 2 }}>{meta?.configurable ? 'Configurable Cipher' : 'Static Cipher'}</div>
          </div>

          <button onClick={() => setExpanded(!expanded)} className="cs-btn cs-btn-sm cs-btn-ghost" style={{ padding: 6, borderRadius: 8 }}>
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          <button onClick={() => removeNode(node.id)} className="cs-btn cs-btn-sm cs-btn-danger" style={{ padding: 6, borderRadius: 8 }}>
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        {expanded && (
          <div style={{ padding: '16px', position: 'relative', zIndex: 1 }}>
            {meta?.configurable && (
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
                  Configuration
                </div>
                <ConfigFields cipherId={node.cipherId} config={node.config} color={color} onUpdate={(cfg) => updateConfig(node.id, cfg)} />
              </div>
            )}

            {/* I/O Section */}
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
              Execution Data
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, background: 'rgba(0,0,0,0.15)', padding: 8, borderRadius: 12, border: '1px solid var(--surface-border)' }}>
              {!hasRun ? (
                <div style={{ fontSize: 12, color: 'var(--text-muted)', fontStyle: 'italic', textAlign: 'center', padding: '12px 0' }}>
                  Pipeline pending execution.
                </div>
              ) : (
                <>
                  <IOBox label="IN" value={node.inputText ?? ''} color={color} isCopied={copiedIn} onCopy={() => copyText(node.inputText!, setCopiedIn)} dimmed />
                  {node.error && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 12px', borderRadius: 8, background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)', fontSize: 12, color: 'var(--error-base)' }}>
                      <AlertCircle size={14} /> {node.error}
                    </div>
                  )}
                  <IOBox label="OUT" value={node.outputText ?? ''} color={color} isCopied={copiedOut} onCopy={() => copyText(node.outputText!, setCopiedOut)} />
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function IOBox({ label, value, color, isCopied, onCopy, dimmed }: { label: string; value: string; color: string; isCopied: boolean; onCopy: () => void; dimmed?: boolean; }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'stretch',
      background: dimmed ? 'transparent' : 'rgba(0,0,0,0.2)',
      border: `1px solid ${dimmed ? 'transparent' : color + '40'}`,
      borderRadius: 8, overflow: 'hidden',
      boxShadow: dimmed ? 'none' : `inset 2px 0 0 ${color}`
    }}>
      <div style={{
        width: 48, display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: dimmed ? 'rgba(255,255,255,0.03)' : `${color}15`,
        color: dimmed ? 'var(--text-muted)' : color,
        fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em'
      }}>
        {label}
      </div>
      <div style={{ flex: 1, padding: '8px 12px', fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: dimmed ? 'var(--text-secondary)' : 'var(--text-primary)', wordBreak: 'break-all', maxHeight: 80, overflowY: 'auto', lineHeight: 1.6 }}>
        {value || <span style={{ opacity: 0.5 }}>empty</span>}
      </div>
      <button onClick={onCopy} style={{ width: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'transparent', border: 'none', borderLeft: `1px solid ${dimmed ? 'rgba(255,255,255,0.05)' : color + '20'}`, cursor: 'pointer', color: isCopied ? 'var(--success-base)' : 'var(--text-muted)' }} title="Copy">
        {isCopied ? <Check size={14} /> : <Copy size={14} />}
      </button>
    </div>
  );
}
