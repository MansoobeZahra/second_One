// ============================================================
// Caesar Cipher
// Shifts each letter in the alphabet by `shift` positions.
// Non-alpha characters are passed through unchanged.
// decrypt() uses the inverse shift (-shift mod 26).
// ============================================================

export function encrypt(text: string, shift: number): string {
  const s = ((shift % 26) + 26) % 26; // normalise to 0-25
  return text.replace(/[a-zA-Z]/g, (ch) => {
    const base = ch >= 'a' ? 97 : 65;
    return String.fromCharCode(((ch.charCodeAt(0) - base + s) % 26) + base);
  });
}

export function decrypt(text: string, shift: number): string {
  return encrypt(text, -shift); // inverse is negated shift
}
