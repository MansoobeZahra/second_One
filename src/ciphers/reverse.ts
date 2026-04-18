// ============================================================
// Reverse Cipher (config-free bonus)
// Reversing a string is its own inverse: reverse(reverse(x)) = x
// ============================================================

export function encrypt(text: string): string {
  return text.split('').reverse().join('');
}

export function decrypt(text: string): string {
  return encrypt(text); // self-inverse
}
