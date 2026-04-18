import React from 'react';
import {
  DndContext, closestCenter, KeyboardSensor, PointerSensor,
  useSensor, useSensors, type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext, sortableKeyboardCoordinates,
  verticalListSortingStrategy, arrayMove,
} from '@dnd-kit/sortable';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import { Layers } from 'lucide-react';
import { usePipelineStore } from '../store/pipelineStore';
import { CipherNode } from './CipherNode';

function AnimatedFlowConnector({ mode, isReversedConnection }: { mode: 'encrypt' | 'decrypt', isReversedConnection?: boolean }) {
  // If mode is decrypt, visual flow is upwards technically, but we render nodes from bottom to top of the chain. 
  // It looks coolest if the dash animation flows downward in encrypt, and upward in decrypt.
  return (
    <div className="flow-connector-wrapper">
      <svg className="flow-svg" preserveAspectRatio="none">
        <path d="M 20 0 L 20 48" className="flow-path-bg" />
        <path d="M 20 0 L 20 48" className={`flow-path-animated ${mode === 'decrypt' ? 'decrypt-mode' : ''}`} />
      </svg>
    </div>
  );
}

export function Pipeline() {
  const { nodes, reorderNodes, mode, hasRun } = usePipelineStore();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = nodes.findIndex((n) => n.id === active.id);
    const newIndex = nodes.findIndex((n) => n.id === over.id);
    reorderNodes(arrayMove(nodes, oldIndex, newIndex).map(n => n.id));
  };

  if (nodes.length === 0) {
    return (
      <div className="pipeline-area" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div className="glass-card" style={{ padding: '40px 32px', textAlign: 'center', maxWidth: 360 }}>
          <div style={{
            width: 72, height: 72, borderRadius: 20,
            background: 'var(--surface-bg)',
            border: '1px solid var(--surface-border)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px',
            color: 'var(--accent-light)',
            boxShadow: 'inset 0 0 20px rgba(99,102,241,0.1)'
          }}>
            <Layers size={32} />
          </div>
          <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 8, letterSpacing: '-0.02em' }}>
            Build Execution Pipeline
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
            Add ciphers from the library on the left. Stack at least <strong style={{ color: 'var(--accent-light)' }}>3 nodes</strong> to initialize the cascade engine.
          </div>
        </div>
      </div>
    );
  }

  const displayNodes = mode === 'decrypt' ? [...nodes].reverse() : nodes;

  return (
    <div className="pipeline-area">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, padding: '0 8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Cascade Pipeline
          </span>
          <span style={{
            fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 6,
            background: nodes.length >= 3 ? 'var(--success-glow)' : 'var(--accent-glow)',
            color: nodes.length >= 3 ? '#10b981' : 'var(--warning-base)',
            border: `1px solid ${nodes.length >= 3 ? 'rgba(16,185,129,0.5)' : 'rgba(245,158,11,0.5)'}`,
            boxShadow: `0 0 10px ${nodes.length >= 3 ? 'rgba(16,185,129,0.2)' : 'rgba(245,158,11,0.2)'}`
          }}>
            {nodes.length} node{nodes.length !== 1 ? 's' : ''}
          </span>
          {mode === 'decrypt' && (
            <span style={{ fontSize: 11, fontWeight: 700, color: '#10b981', background: 'rgba(16,185,129,0.1)', padding: '2px 8px', borderRadius: 6, border: '1px solid rgba(16,185,129,0.3)' }}>
              ↑ REVERSED
            </span>
          )}
        </div>
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd} modifiers={[restrictToVerticalAxis]}>
        <SortableContext items={nodes.map((n) => n.id)} strategy={verticalListSortingStrategy}>
          {displayNodes.map((node, idx) => (
            <React.Fragment key={node.id}>
              {/* Connector from top for the first node if we wanted, but let's stick to between nodes */}
              <CipherNode node={node} index={idx} mode={mode} />
              {idx < displayNodes.length - 1 && (
                <AnimatedFlowConnector mode={mode} />
              )}
            </React.Fragment>
          ))}
        </SortableContext>
      </DndContext>
      <div style={{ height: 60 }} />
    </div>
  );
}
