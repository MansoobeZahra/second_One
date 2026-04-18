// ============================================================
// XOR Cipher
// XORs each UTF-16 code unit with the repeating key's code units,
// then encodes to a hex string so it stays printable and chainable.
// XOR is its own inverse: decrypt simply calls encrypt again.
// ============================================================

export function encrypt(text: string, key: string): string {
  if (!key) return text;
  const result: string[] = [];
  for (let i = 0; i < text.length; i++) {
    const charCode = text.charCodeAt(i) ^ key.charCodeAt(i % key.length);
    result.push(charCode.toString(16).padStart(4, '0'));
  }
  return result.join('');
}

export function decrypt(text: string, key: string): string {
  if (!key) return text;
  // Parse hex pairs back to code units, then XOR again
  const result: string[] = [];
  for (let i = 0; i < text.length; i += 4) {
    const charCode = parseInt(text.substring(i, i + 4), 16);
    result.push(String.fromCharCode(charCode ^ key.charCodeAt((i / 4) % key.length)));
  }
  return result.join('');
}
