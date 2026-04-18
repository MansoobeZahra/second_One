import React, { useEffect } from 'react';
import { TopBar } from './components/TopBar';
import { Sidebar } from './components/Sidebar';
import { Pipeline } from './components/Pipeline';
import { OutputPanel } from './components/OutputPanel';
import { usePipelineStore } from './store/pipelineStore';

export default function App() {
  const theme = usePipelineStore((s) => s.theme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Handle keyboard shortcuts (Undo/Redo)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
        if (e.shiftKey) {
          usePipelineStore.getState().redo();
        } else {
          usePipelineStore.getState().undo();
        }
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'y') {
        usePipelineStore.getState().redo();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <div className="cyber-bg" />
      <div className="cyber-grid" />
      <div className="app-shell animate-fade-in">
        <TopBar />
        <div style={{ display: 'contents' }}>
          <Sidebar />
          <Pipeline />
          <OutputPanel />
        </div>
      </div>
      <div style={{
        position: 'fixed',
        bottom: '12px',
        left: '12px',
        fontSize: '10px',
        color: 'var(--text-muted)',
        opacity: 0.5,
        zIndex: 100,
        pointerEvents: 'none',
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
        fontWeight: 600
      }}>
        © 2026 mansoobezahra
      </div>
      <div style={{
        position: 'fixed',
        bottom: '12px',
        right: '12px',
        fontSize: '10px',
        color: 'var(--text-muted)',
        opacity: 0.5,
        zIndex: 100,
        pointerEvents: 'none',
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
        fontWeight: 600
      }}>
        CipherStack Engine v1.0
      </div>
    </>
  );
}
