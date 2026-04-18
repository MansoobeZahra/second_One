// ============================================================
// Cipher Registry
// Central registry that maps each CipherId to its metadata and
// its encrypt/decrypt functions. Adding a new cipher only requires
// adding it here — no other files need to change.
// ============================================================

import type { CipherId, CipherMeta, CipherConfig } from '../types';
import * as caesar from './caesar';
import * as xor from './xor';
import * as vigenere from './vigenere';
import * as railFence from './railFence';
import * as substitution from './substitution';
import * as columnar from './columnar';
import * as base64 from './base64';
import * as reverse from './reverse';
import * as rot13 from './rot13';

// ─── Cipher Metadata (sidebar library) ───────────────────────
export const CIPHER_LIBRARY: CipherMeta[] = [
  {
    id: 'caesar',
    label: 'Caesar Cipher',
    description: 'Shifts each letter by N positions in the alphabet.',
    configurable: true,
    color: 'cipher-blue',
    defaultConfig: { shift: 3 },
  },
  {
    id: 'xor',
    label: 'XOR Cipher',
    description: 'XORs each character with a repeating key string.',
    configurable: true,
    color: 'cipher-green',
    defaultConfig: { key: 'abc' },
  },
  {
    id: 'vigenere',
    label: 'Vigenère Cipher',
    description: 'Polyalphabetic substitution using a keyword.',
    configurable: true,
    color: 'cipher-purple',
    defaultConfig: { keyword: 'secret' },
  },
  {
    id: 'railFence',
    label: 'Rail Fence',
    description: 'Transposition cipher that writes text in a zigzag.',
    configurable: true,
    color: 'cipher-orange',
    defaultConfig: { rails: 3 },
  },
  {
    id: 'substitution',
    label: 'Substitution',
    description: 'Replaces each letter using a custom 26-char alphabet.',
    configurable: true,
    color: 'cipher-pink',
    defaultConfig: { alphabet: 'zyxwvutsrqponmlkjihgfedcba' },
  },
  {
    id: 'columnar',
    label: 'Columnar Transposition',
    description: 'Rearranges text by writing rows and reading columns.',
    configurable: true,
    color: 'cipher-yellow',
    defaultConfig: { keyword: 'cipher' },
  },
  {
    id: 'base64',
    label: 'Base64',
    description: 'Encodes text to Base64 (bonus, config-free).',
    configurable: false,
    color: 'cipher-teal',
    defaultConfig: {},
  },
  {
    id: 'reverse',
    label: 'Reverse',
    description: 'Reverses the entire string (self-inverse).',
    configurable: false,
    color: 'cipher-red',
    defaultConfig: {},
  },
  {
    id: 'rot13',
    label: 'ROT13',
    description: 'Rotates each letter 13 positions (self-inverse).',
    configurable: false,
    color: 'cipher-indigo',
    defaultConfig: {},
  },
];

export const CIPHER_MAP: Record<string, CipherMeta> = Object.fromEntries(
  CIPHER_LIBRARY.map((c) => [c.id, c])
);

// ─── Run a single cipher node ─────────────────────────────────
export function runCipher(
  cipherId: CipherId,
  config: CipherConfig,
  text: string,
  mode: 'encrypt' | 'decrypt'
): string {
  const fn = mode === 'encrypt' ? 'encrypt' : 'decrypt';

  switch (cipherId) {
    case 'caesar': {
      const { shift } = config as { shift: number };
      return caesar[fn](text, shift ?? 0);
    }
    case 'xor': {
      const { key } = config as { key: string };
      return xor[fn](text, key ?? '');
    }
    case 'vigenere': {
      const { keyword } = config as { keyword: string };
      return vigenere[fn](text, keyword ?? '');
    }
    case 'railFence': {
      const { rails } = config as { rails: number };
      return railFence[fn](text, rails ?? 2);
    }
    case 'substitution': {
      const { alphabet } = config as { alphabet: string };
      return substitution[fn](text, alphabet ?? 'zyxwvutsrqponmlkjihgfedcba');
    }
    case 'columnar': {
      const { keyword } = config as { keyword: string };
      return columnar[fn](text, keyword ?? 'key');
    }
    case 'base64':
      return base64[fn](text);
    case 'reverse':
      return reverse[fn](text);
    case 'rot13':
      return rot13[fn](text);
    default:
      return text;
  }
}
