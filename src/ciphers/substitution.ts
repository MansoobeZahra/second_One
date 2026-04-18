// ============================================================
// Substitution Cipher
// Replaces each letter with the corresponding character from a
// custom 26-character alphabet (a-z mapping). decrypt() builds
// the reverse map. Non-alpha characters are preserved.
// ============================================================

const STD = 'abcdefghijklmnopqrstuvwxyz';

function normalise(alphabet: string): string {
  // Ensure exactly 26 unique lowercase chars; fall back to reverse alphabet on invalid input
  const cleaned = alphabet.toLowerCase().replace(/[^a-z]/g, '');
  const unique = [...new Set(cleaned)].join('');
  if (unique.length < 26) {
    // Fill missing letters
    const missing = STD.split('').filter((c) => !unique.includes(c));
    return unique + missing.join('');
  }
  return unique.slice(0, 26);
}

export function encrypt(text: string, alphabet: string): string {
  const key = normalise(alphabet);
  return text.replace(/[a-zA-Z]/g, (ch) => {
    const isUpper = ch >= 'A' && ch <= 'Z';
    const idx = STD.indexOf(ch.toLowerCase());
    const sub = key[idx];
    return isUpper ? sub.toUpperCase() : sub;
  });
}

export function decrypt(text: string, alphabet: string): string {
  const key = normalise(alphabet);
  // Build reverse map: substituted char → original char
  return text.replace(/[a-zA-Z]/g, (ch) => {
    const isUpper = ch >= 'A' && ch <= 'Z';
    const idx = key.indexOf(ch.toLowerCase());
    const original = STD[idx];
    return isUpper ? original.toUpperCase() : original;
  });
}
