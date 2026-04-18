// ============================================================
// ROT13 Cipher (config-free bonus)
// Rotates each letter by 13 positions. Self-inverse.
// ============================================================

export function encrypt(text: string): string {
  return text.replace(/[a-zA-Z]/g, (ch) => {
    const base = ch >= 'a' ? 97 : 65;
    return String.fromCharCode(((ch.charCodeAt(0) - base + 13) % 26) + base);
  });
}

export function decrypt(text: string): string {
  return encrypt(text); // self-inverse
}
