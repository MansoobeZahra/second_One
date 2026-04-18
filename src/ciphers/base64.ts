// ============================================================
// Base64 Cipher (config-free bonus)
// Uses the browser's built-in btoa/atob with UTF-8 safe encoding.
// ============================================================

export function encrypt(text: string): string {
  try {
    // Encode UTF-8 bytes safely
    return btoa(encodeURIComponent(text).replace(/%([0-9A-F]{2})/g, (_, p1) =>
      String.fromCharCode(parseInt(p1, 16))
    ));
  } catch {
    return text;
  }
}

export function decrypt(text: string): string {
  try {
    return decodeURIComponent(
      atob(text)
        .split('')
        .map((c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0'))
        .join('')
    );
  } catch {
    return text;
  }
}
