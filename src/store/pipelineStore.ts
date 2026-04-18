// ============================================================
// CipherStack Zustand Store
// Central state management for the entire application.
// ============================================================

import { create } from 'zustand';
import type { PipelineNode, CipherId, CipherConfig, PipelineMode, Preset } from '../types';
import { runCipher, CIPHER_MAP } from '../ciphers';

// ─── Preset Pipelines ─────────────────────────────────────────
export const PRESETS: Preset[] = [
  {
    name: 'Test Case 1',
    description: 'Caesar(3) → XOR("abc") → Vigenère("secret")',
    nodes: [
      { cipherId: 'caesar', config: { shift: 3 } },
      { cipherId: 'xor', config: { key: 'abc' } },
      { cipherId: 'vigenere', config: { keyword: 'secret' } },
    ],
  },
  {
    name: 'Test Case 2',
    description: 'Rail Fence(3) → Substitution(reverse) → Caesar(5)',
    nodes: [
      { cipherId: 'railFence', config: { rails: 3 } },
      { cipherId: 'substitution', config: { alphabet: 'zyxwvutsrqponmlkjihgfedcba' } },
      { cipherId: 'caesar', config: { shift: 5 } },
    ],
  },
  {
    name: 'Test Case 3',
    description: 'XOR("hackathon") → Reverse → XOR("hackathon") → Rail Fence(4)',
    nodes: [
      { cipherId: 'xor', config: { key: 'hackathon' } },
      { cipherId: 'reverse', config: {} },
      { cipherId: 'xor', config: { key: 'hackathon' } },
      { cipherId: 'railFence', config: { rails: 4 } },
    ],
  },
  {
    name: 'Test Case 4',
    description: 'Caesar(7) → XOR("vyro") → Base64 → Columnar("hackathon") → Vigenère("amna")',
    nodes: [
      { cipherId: 'caesar', config: { shift: 7 } },
      { cipherId: 'xor', config: { key: 'vyro' } },
      { cipherId: 'base64', config: {} },
      { cipherId: 'columnar', config: { keyword: 'hackathon' } },
      { cipherId: 'vigenere', config: { keyword: 'amna' } },
    ],
  },
  {
    name: 'Full Stack Demo',
    description: 'All 6 configurable ciphers in sequence',
    nodes: [
      { cipherId: 'caesar', config: { shift: 13 } },
      { cipherId: 'vigenere', config: { keyword: 'cipher' } },
      { cipherId: 'substitution', config: { alphabet: 'qwertyuiopasdfghjklzxcvbnm' } },
      { cipherId: 'railFence', config: { rails: 4 } },
      { cipherId: 'columnar', config: { keyword: 'stack' } },
      { cipherId: 'xor', config: { key: 'deepmind' } },
    ],
  },
];

// ─── Helper ───────────────────────────────────────────────────
let nodeCounter = 0;
function makeId(): string {
  return `node-${Date.now()}-${nodeCounter++}`;
}

function executeNodes(
  nodes: PipelineNode[],
  plaintext: string,
  mode: PipelineMode
): PipelineNode[] {
  const ordered = mode === 'encrypt' ? [...nodes] : [...nodes].reverse();
  let current = plaintext;

  const withIO = ordered.map((node) => {
    const input = current;
    let output = input;
    let error: string | undefined;
    try {
      output = runCipher(node.cipherId, node.config, input, mode);
    } catch (e) {
      error = (e as Error).message;
      output = input; // pass through on error
    }
    current = output;
    return { ...node, inputText: input, outputText: output, error };
  });

  // Return in original order with populated I/O
  if (mode === 'decrypt') {
    // reverse back to original order for display
    return withIO.reverse();
  }
  return withIO;
}

// ─── State Shape ──────────────────────────────────────────────
interface PipelineState {
  nodes: PipelineNode[];
  plaintext: string;
  mode: PipelineMode;
  hasRun: boolean;
  theme: 'dark' | 'light';

  // History for undo/redo
  past: PipelineNode[][];
  future: PipelineNode[][];

  // Actions
  setPlaintext: (text: string) => void;
  setMode: (mode: PipelineMode) => void;
  toggleTheme: () => void;
  addNode: (cipherId: CipherId) => void;
  removeNode: (id: string) => void;
  reorderNodes: (ids: string[]) => void;
  updateConfig: (id: string, config: Partial<CipherConfig>) => void;
  runPipeline: () => void;
  clearPipeline: () => void;
  undo: () => void;
  redo: () => void;
  loadPreset: (preset: Preset) => void;
  exportJSON: () => string;
  importJSON: (json: string) => void;
}

// ─── Store ────────────────────────────────────────────────────
export const usePipelineStore = create<PipelineState>((set, get) => ({
  nodes: [],
  plaintext: '',
  mode: 'encrypt',
  hasRun: false,
  theme: 'dark',
  past: [],
  future: [],

  setPlaintext: (text) => set({ plaintext: text, hasRun: false }),
  setMode: (mode) => set({ mode, hasRun: false }),
  toggleTheme: () => set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),

  addNode: (cipherId) => {
    const meta = CIPHER_MAP[cipherId];
    const newNode: PipelineNode = {
      id: makeId(),
      cipherId,
      config: { ...meta.defaultConfig },
    };
    set((s) => ({
      past: [...s.past, s.nodes],
      future: [],
      nodes: [...s.nodes, newNode],
      hasRun: false,
    }));
  },

  removeNode: (id) => {
    set((s) => ({
      past: [...s.past, s.nodes],
      future: [],
      nodes: s.nodes.filter((n) => n.id !== id),
      hasRun: false,
    }));
  },

  reorderNodes: (ids) => {
    set((s) => {
      const map = new Map(s.nodes.map((n) => [n.id, n]));
      const reordered = ids.map((id) => map.get(id)!).filter(Boolean);
      return {
        past: [...s.past, s.nodes],
        future: [],
        nodes: reordered,
        hasRun: false,
      };
    });
  },

  updateConfig: (id, config) => {
    set((s) => ({
      nodes: s.nodes.map((n) =>
        n.id === id ? { ...n, config: { ...n.config, ...config } } : n
      ),
      hasRun: false,
    }));
  },

  runPipeline: () => {
    const { nodes, plaintext, mode } = get();
    if (nodes.length < 3) return;
    const executed = executeNodes(nodes, plaintext, mode);
    set({ nodes: executed, hasRun: true });
  },

  clearPipeline: () => {
    set((s) => ({
      past: [...s.past, s.nodes],
      future: [],
      nodes: [],
      hasRun: false,
    }));
  },

  undo: () => {
    set((s) => {
      if (s.past.length === 0) return s;
      const prev = s.past[s.past.length - 1];
      return {
        past: s.past.slice(0, -1),
        future: [s.nodes, ...s.future],
        nodes: prev,
        hasRun: false,
      };
    });
  },

  redo: () => {
    set((s) => {
      if (s.future.length === 0) return s;
      const next = s.future[0];
      return {
        past: [...s.past, s.nodes],
        future: s.future.slice(1),
        nodes: next,
        hasRun: false,
      };
    });
  },

  loadPreset: (preset) => {
    const newNodes: PipelineNode[] = preset.nodes.map((n) => ({
      id: makeId(),
      cipherId: n.cipherId,
      config: { ...n.config },
    }));
    set((s) => ({
      past: [...s.past, s.nodes],
      future: [],
      nodes: newNodes,
      hasRun: false,
      plaintext: s.plaintext,
    }));
  },

  exportJSON: () => {
    const { nodes, plaintext } = get();
    return JSON.stringify(
      {
        plaintext,
        nodes: nodes.map(({ id, cipherId, config }) => ({ id, cipherId, config })),
      },
      null,
      2
    );
  },

  importJSON: (json) => {
    try {
      const data = JSON.parse(json);
      const imported: PipelineNode[] = (data.nodes ?? []).map(
        (n: { cipherId: CipherId; config: CipherConfig }) => ({
          id: makeId(),
          cipherId: n.cipherId,
          config: n.config,
        })
      );
      set((s) => ({
        past: [...s.past, s.nodes],
        future: [],
        nodes: imported,
        plaintext: data.plaintext ?? s.plaintext,
        hasRun: false,
      }));
    } catch {
      alert('Invalid JSON pipeline file.');
    }
  },
}));
