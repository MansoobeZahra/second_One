// ============================================================
// CipherStack — Shared Type Definitions
// ============================================================

export type CipherId =
  | 'caesar'
  | 'xor'
  | 'vigenere'
  | 'railFence'
  | 'substitution'
  | 'columnar'
  | 'base64'
  | 'reverse'
  | 'rot13';

/** Config shapes per cipher */
export interface CaesarConfig { shift: number }
export interface XorConfig    { key: string }
export interface VigenereConfig { keyword: string }
export interface RailFenceConfig { rails: number }
export interface SubstitutionConfig { alphabet: string }
export interface ColumnarConfig { keyword: string }
export interface EmptyConfig {}

export type CipherConfig =
  | CaesarConfig
  | XorConfig
  | VigenereConfig
  | RailFenceConfig
  | SubstitutionConfig
  | ColumnarConfig
  | EmptyConfig;

/** A single node in the pipeline */
export interface PipelineNode {
  id: string;            // unique uuid
  cipherId: CipherId;
  config: CipherConfig;
  /** Populated after running the pipeline */
  inputText?: string;
  outputText?: string;
  error?: string;
}

/** Cipher metadata for the sidebar library */
export interface CipherMeta {
  id: CipherId;
  label: string;
  description: string;
  configurable: boolean;  // counts toward the mandatory-3 minimum
  color: string;          // tailwind hue class
  defaultConfig: CipherConfig;
}

export type PipelineMode = 'encrypt' | 'decrypt';

/** Preset pipeline definition */
export interface Preset {
  name: string;
  description: string;
  nodes: Omit<PipelineNode, 'id' | 'inputText' | 'outputText' | 'error'>[];
}
