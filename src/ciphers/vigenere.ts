// ============================================================
// Vigenère Cipher
// Polyalphabetic substitution. Each letter is shifted by the
// corresponding letter in the keyword (cycling). Non-alpha
// characters are passed through and the keyword index does NOT
// advance for them, ensuring perfect round-trip.
// ============================================================

function processVigenere(text: string, keyword: string, mode: 'encrypt' | 'decrypt'): string {
  if (!keyword) return text;
  const key = keyword.toLowerCase().replace(/[^a-z]/g, '');
  if (!key) return text;

  let keyIndex = 0;
  return text.replace(/[a-zA-Z]/g, (ch) => {
    const base = ch >= 'a' ? 97 : 65;
    const shift = key.charCodeAt(keyIndex % key.length) - 97;
    keyIndex++;
    if (mode === 'encrypt') {
      return String.fromCharCode(((ch.charCodeAt(0) - base + shift) % 26) + base);
    } else {
      return String.fromCharCode(((ch.charCodeAt(0) - base - shift + 26) % 26) + base);
    }
  });
}

export function encrypt(text: string, keyword: string): string {
  return processVigenere(text, keyword, 'encrypt');
}

export function decrypt(text: string, keyword: string): string {
  return processVigenere(text, keyword, 'decrypt');
}
